#!/bin/sh
# Turns a Softechinfra document (HTML) into an A4 PDF with Google Chrome, nothing else needed.
#   sh pdf.sh input.html output.pdf
# The built templates embed their fonts and logos, so they print the same from any folder.
# Set CHROME to Chrome's path if it isn't in the usual macOS place.
set -e
[ -n "$2" ] || { echo "usage: sh pdf.sh input.html output.pdf"; exit 1; }
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
IN="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
case "$2" in /*) OUT="$2" ;; *) OUT="$(pwd)/$2" ;; esac
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=4000 \
  --print-to-pdf="$OUT" "file://$IN" 2>/dev/null
[ -s "$OUT" ] && echo "$OUT"
