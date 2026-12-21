@echo off
rem Windows: double-click this. It finds the photo in this folder, converts it, and opens the page.
cd /d "%~dp0"

set "JS=tools\embed-photo.js"
if not exist "%JS%" set "JS=embed-photo.js"
set "PY=tools\embed_photo.py"
if not exist "%PY%" set "PY=embed_photo.py"

where node >nul 2>nul && goto usenode
where py >nul 2>nul && goto usepy
where python >nul 2>nul && goto usepython
echo Node.js or Python was not found, so the photo can't be converted automatically.
echo The page will open and ask you to choose a photo instead.
pause
goto open

:usenode
node "%JS%"
goto done

:usepy
py "%PY%"
goto done

:usepython
python "%PY%"

:done
if errorlevel 1 (
  echo.
  echo No photo was converted - see the message above.
  echo The page will open and ask you to choose a photo instead.
  pause
)

:open
start "" "index.html"
