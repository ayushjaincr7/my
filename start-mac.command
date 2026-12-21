#!/bin/bash
# Mac / Linux: double-click this. It finds the photo in this folder, converts it, and opens the page.
# (First time on a Mac: right-click this file -> Open, then confirm.)
cd "$(dirname "$0")" || exit 1

if command -v node >/dev/null 2>&1; then
  node tools/embed-photo.js
elif command -v python3 >/dev/null 2>&1; then
  python3 tools/embed_photo.py
else
  echo "Please install Node.js (https://nodejs.org) or Python 3, then double-click this again."
  read -r -p "Press Enter to close"
  exit 1
fi

if [ $? -ne 0 ]; then
  echo
  echo "Could not convert the photo - see the message above."
  read -r -p "Press Enter to close"
  exit 1
fi

open index.html 2>/dev/null || xdg-open index.html
