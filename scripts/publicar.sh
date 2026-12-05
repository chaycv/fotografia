#!/bin/bash
# Publica el sitio en Hostinger por FTP.
# Uso (en Terminal, desde cualquier carpeta):
#   bash ~/development/photographer-portfolio/scripts/publicar.sh
#
# Sube lo que está guardado en git (último commit), no los archivos sin guardar.
# No sube _originals/, scripts/, README.md ni archivos ocultos de macOS.
# La contraseña se pide al ejecutar y no se guarda en ningún archivo del proyecto.

set -euo pipefail
cd "$(dirname "$0")/.."

echo "Datos en Hostinger: hPanel → Archivos → Cuentas FTP"
read -r -p "Servidor FTP [ftp.isaiascv.com]: " HOST;   HOST=${HOST:-ftp.isaiascv.com}
read -r -p "Usuario FTP (ej. u123456789 o u123456789.isaiascv.com): " FTPUSER
read -r -s -p "Contraseña FTP: " FTPPASS; echo
read -r -p "Carpeta del sitio en el servidor [public_html]: " DIR; DIR=${DIR:-public_html}
DIR=${DIR#/}; DIR=${DIR%/}

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
CFG="$TMP/curl.cfg"; : > "$CFG"; chmod 600 "$CFG"
esc() { local v=${1//\\/\\\\}; printf '%s' "${v//\"/\\\"}"; }
printf 'user = "%s:%s"\n' "$(esc "$FTPUSER")" "$(esc "$FTPPASS")" > "$TMP/auth.cfg"; chmod 600 "$TMP/auth.cfg"
BASE="ftp://$HOST/${DIR:+$DIR/}"

echo "Probando conexión…"
curl -sS --ssl --config "$TMP/auth.cfg" --list-only "$BASE" > "$TMP/listado.txt"
echo "Conectado. Contenido actual de /$DIR:"; sed 's/^/  /' "$TMP/listado.txt"

# Respaldo del .htaccess actual del servidor, por si se necesita volver atrás
if grep -qx ".htaccess" "$TMP/listado.txt"; then
  mkdir -p respaldos
  B="respaldos/htaccess-servidor-$(date +%Y%m%d-%H%M%S).txt"
  curl -sS --ssl --config "$TMP/auth.cfg" "$BASE.htaccess" -o "$B" && echo "Respaldo del .htaccess del servidor: $B"
fi

# Archivos a subir: lo guardado en git, sin lo que no es parte del sitio
git ls-tree -r --name-only HEAD \
  | grep -v -E '^(_originals/|scripts/|respaldos/|README\.md$|\.gitignore$|\.impeccable/)' \
  | grep -v '\.DS_Store$' > "$TMP/archivos.txt"

mkdir -p "$TMP/sitio"; git archive HEAD | tar -x -C "$TMP/sitio"
TOTAL=$(wc -l < "$TMP/archivos.txt" | tr -d ' ')
while IFS= read -r f; do
  printf 'upload-file = "%s"\nurl = "%s%s"\n' "$TMP/sitio/$f" "$BASE" "$f" >> "$CFG"
done < "$TMP/archivos.txt"

read -r -p "Se subirán $TOTAL archivos a $HOST/$DIR. ¿Continuar? (s/N) " OK
[[ "$OK" =~ ^[sS]$ ]] || { echo "Cancelado. No se subió nada."; exit 1; }

curl --ssl --ftp-create-dirs --config "$TMP/auth.cfg" --config "$CFG" --progress-bar -o /dev/null
echo "Listo: $TOTAL archivos publicados. Abre https://isaiascv.com"
