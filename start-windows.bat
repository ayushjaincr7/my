@echo off
rem Windows: double-click this. It finds the photo in this folder, converts it, and opens the page.
cd /d "%~dp0"

where node >nul 2>nul && goto usenode
where py >nul 2>nul && goto usepy
where python >nul 2>nul && goto usepython
echo Please install Node.js (https://nodejs.org) or Python, then double-click this again.
pause
exit /b 1

:usenode
node tools\embed-photo.js
goto done

:usepy
py tools\embed_photo.py
goto done

:usepython
python tools\embed_photo.py

:done
if errorlevel 1 (
  echo.
  echo Could not convert the photo - see the message above.
  pause
  exit /b 1
)
start "" "index.html"
