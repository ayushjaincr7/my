#!/bin/bash
# Mac / Linux: double-click this. It finds the photo in this folder, converts it, and opens the page.
# (First time on a Mac: right-click this file -> Open, then confirm.)
cd "$(dirname "$0")" || exit 1

JS="tools/embed-photo.js";  [ -f "$JS" ] || JS="embed-photo.js"
PY="tools/embed_photo.py";  [ -f "$PY" ] || PY="embed_photo.py"

ok=1
if command -v node >/dev/null 2>&1; then
  node "$JS" && ok=0
elif command -v python3 >/dev/null 2>&1; then
  python3 "$PY" && ok=0
else
  echo "Node.js or Python 3 was not found, so the photo can't be converted automatically."
fi

if [ $ok -ne 0 ]; then
  echo
  echo "No photo was converted - see the message above."
  echo "The page will open and ask you to choose a photo instead."
  read -r -p "Press Enter to continue"
fi

open index.html 2>/dev/null || xdg-open index.html
