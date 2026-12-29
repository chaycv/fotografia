<?php
/* ==========================================================================
   Formulario de contacto → correo
   Recibe el formulario de pages/contact.html y lo envía por email.
   Solo cambia los datos de abajo si cambias de correo.
   ========================================================================== */

$DESTINO   = 'fotografia@isaiascv.com';   // a dónde llegan los mensajes
$REMITENTE = 'fotografia@isaiascv.com';   // buzón real del dominio (evita que caiga en spam)
$VOLVER    = 'pages/contact.html';        // página del formulario

$SERVICIOS = ['Boda', 'XV años', 'Evento social', 'Retrato', 'Sesión de estudio', 'Editorial / moda', 'Producto', 'Otro'];

/* -------------------------------------------------------------------------- */

$quiereJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function responder($ok, $mensaje, $errores = []) {
  global $quiereJson, $VOLVER;
  if ($quiereJson) {
    http_response_code($ok ? 200 : ($errores ? 422 : 500));
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok, 'message' => $mensaje, 'errors' => (object) $errores], JSON_UNESCAPED_UNICODE);
  } else {
    // Sin JavaScript: vuelve a la página con el resultado
    header('Location: ' . $VOLVER . ($ok ? '?enviado=1' : '?error=1') . '#formulario', true, 303);
  }
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  header('Location: ' . $VOLVER, true, 303);
  exit;
}

// Campo trampa: invisible para personas; los bots lo llenan. Se finge éxito.
if (!empty($_POST['sitio_web'])) {
  responder(true, 'Gracias, tu mensaje fue enviado.');
}

// Limpia texto: sin saltos de línea en campos de una línea (evita inyección de cabeceras)
function linea($v, $max) { return mb_substr(trim(preg_replace('/[\r\n\t]+/', ' ', (string) $v)), 0, $max); }

$nombre   = linea($_POST['nombre'] ?? '', 100);
$email    = linea($_POST['email'] ?? '', 150);
$telefono = linea($_POST['telefono'] ?? '', 30);
$servicio = linea($_POST['servicio'] ?? '', 40);
$fecha    = linea($_POST['fecha'] ?? '', 10);
$mensaje  = mb_substr(trim((string) ($_POST['mensaje'] ?? '')), 0, 3000);

$errores = [];
if (mb_strlen($nombre) < 2)                          $errores['nombre']   = 'Escribe tu nombre.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))      $errores['email']    = 'Escribe un correo válido.';
$digitos = preg_replace('/\D/', '', $telefono);
if (strlen($digitos) < 10 || strlen($digitos) > 15)  $errores['telefono'] = 'Escribe un teléfono de 10 dígitos.';
if (!in_array($servicio, $SERVICIOS, true))          $errores['servicio'] = 'Elige el tipo de servicio.';
if ($fecha !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $fecha)) $errores['fecha'] = 'Fecha no válida.';
if (mb_strlen($mensaje) < 10)                        $errores['mensaje']  = 'Cuéntame un poco más sobre tu evento o sesión.';

if ($errores) {
  responder(false, 'Revisa los campos marcados.', $errores);
}

$fechaTexto = $fecha !== '' ? date('d/m/Y', strtotime($fecha)) : 'Sin definir';

$cuerpo = "Nueva solicitud desde isaiascv.com\n"
        . "----------------------------------------\n\n"
        . "Nombre:    $nombre\n"
        . "Correo:    $email\n"
        . "Teléfono:  $telefono\n"
        . "Servicio:  $servicio\n"
        . "Fecha:     $fechaTexto\n\n"
        . "Mensaje:\n$mensaje\n\n"
        . "----------------------------------------\n"
        . "WhatsApp: https://wa.me/" . (strlen($digitos) === 10 ? '52' . $digitos : $digitos) . "\n"
        . "Responde a este correo para contestarle directamente.\n";

$asunto = '=?UTF-8?B?' . base64_encode("Solicitud: $servicio — $nombre") . '?=';
$nombreCodificado = '=?UTF-8?B?' . base64_encode($nombre) . '?=';

$cabeceras = implode("\r\n", [
  'From: =?UTF-8?B?' . base64_encode('Formulario isaiascv.com') . "?= <$REMITENTE>",
  "Reply-To: $nombreCodificado <$email>",
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
  'X-Mailer: isaiascv.com',
]);

$enviado = @mail($DESTINO, $asunto, $cuerpo, $cabeceras, '-f' . $REMITENTE);

if ($enviado) {
  responder(true, 'Gracias, ' . $nombre . '. Recibí tu mensaje y te contactaré pronto.');
}
responder(false, 'No se pudo enviar el mensaje. Intenta de nuevo o escríbeme por WhatsApp.');
