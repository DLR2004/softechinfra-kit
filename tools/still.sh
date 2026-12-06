#!/bin/sh
# Renders an HTML file to a PNG at 2x density with Google Chrome, nothing else needed.
#   sh tools/still.sh input.html output.png 1200 630
# Width and height are the design size in CSS pixels; the PNG is twice that.
# Set CHROME to Chrome's path if it isn't in the usual macOS place (on Linux: google-chrome).
set -e
[ -n "$4" ] || { echo "usage: sh tools/still.sh input.html output.png width height"; exit 1; }
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
IN="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
case "$2" in /*) OUT="$2" ;; *) OUT="$(pwd)/$2" ;; esac
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
  --window-size="$3,$4" --virtual-time-budget=4000 --screenshot="$OUT" "file://$IN" 2>/dev/null
[ -s "$OUT" ] && echo "$OUT"
