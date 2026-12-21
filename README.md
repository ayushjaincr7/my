# ✨ Animated ASCII Portrait

Turn any photo into a **living portrait made of glowing ASCII characters**: it breathes,
blinks, follows your cursor with its eyes, and its hair blows in the wind, strand by strand.

Plain HTML + CSS + JavaScript on a `<canvas>`. No libraries, no build step, no install, no
server, and **your photo never leaves your computer**.

Follow [@aiwithaarzoo](https://www.instagram.com/aiwithaarzoo/) on Instagram for more AI builds like this.

---

## 1. Try it in 30 seconds

1. Download this repo (**Code → Download ZIP**, then unzip) or `git clone` it.
2. Double-click **`index.html`** to open it in Chrome, Edge, Firefox or Safari.
3. If no photo is baked in yet, a **Choose a photo** card appears (or drop a photo onto the page).
   The page remembers your choice in this browser, so reloading doesn't ask again.
4. Press **`C`**, then click **the eye on the left of the screen**, **the eye on the right**, and
   **the bottom of the chin**. Blinking and eye-tracking switch on.

That's the whole portrait, live in your browser. Read on to make it permanent and fine-tune it.

## 2. Make it permanent (your photo converts itself)

Browsers won't let a web page read the pixels of a picture sitting on your disk, so the photo is
baked into `my-portrait.js` once. You don't type anything:

1. Put your photo in this folder (any name; `.jpg`, `.png` or `.webp`).
2. **Windows:** double-click **`start-windows.bat`**. **Mac:** double-click **`start-mac.command`**
   (first time: right-click it, choose *Open*). It finds the photo, converts it, and opens the page.
3. Press **`C`** on the portrait and click the left eye, the right eye and the bottom of the chin.
   The page shows a block of `eyes: ... face: ...` settings (also copied to your clipboard). Paste it
   over the `eyes` and `face` lines at the top of `my-portrait.js`, save, reload. Once only.

It needs [Node.js](https://nodejs.org) **or** Python 3 (either one). Re-running it with a new photo
keeps your eye/face settings. Prefer the terminal? `node tools/embed-photo.js` (finds the photo by
itself) or `node tools/embed-photo.js my-photo.jpg`; `python3 tools/embed_photo.py` does the same.

> If you open the folder with VS Code *Live Server* (or `python -m http.server`), a picture named
> `photo.jpg`, `image.png`, ... in the folder is loaded directly, with no converting.

> 🔒 `my-portrait.js` and photo files are listed in `.gitignore`, so they are **never committed**.
> Your photo stays private even if you push this repo to GitHub.

## Good Morning intro

`index.html` opens with a short sunrise: the sky wakes up, a message writes itself, and when you tap
**Come see** the sun's light floods the screen and melts into the animated portrait. Change the name,
the message, the button and the caption at the top of **`intro.js`** (`CONFIG`). To skip the intro and
open the portrait directly, delete the `<script src="intro.js">` line in `index.html`.

## 3. Fine-tune it (optional)

All settings live at the top of `my-portrait.js` (or `portrait.js`). Positions are fractions of
the photo: `x` 0 = left edge → 1 = right edge, `y` 0 = top → 1 = bottom.
Press **`D`** to see every setting drawn as green shapes over your photo.

| Setting | What it does | Example |
|---|---|---|
| `eyes` | Eye centres and sizes, for blinking and gaze | set by pressing `C` |
| `face` | Face oval; dark areas outside it are treated as hair | set by pressing `C` |
| `wind` | Direction the hair blows: `x: 1` right, `x: -1` left, `y: -0.2` slightly up | `{ x: 1, y: -0.2 }` |
| `body` | Dark clothing areas, so they breathe instead of blowing like hair | `[[[0.05,0.88],[0.2,0.87],[0.25,1],[0.05,1]]]` |
| `hand` | Outline of a visible hand (polygon) | `[[0.23,0.55],[0.28,0.45],…]` |
| `fingers` | Each finger as a line from knuckle to fingertip | `[[[0.23,0.55],[0.26,0.49],[0.29,0.46]], …]` |

To find coordinates for `body`, `hand` and `fingers`: open your photo in any image viewer that
shows the cursor position, and divide by the photo's width/height. Or guess, press `D`, adjust.
Leave them as `[]` if you don't need them.

In `animated-ascii.js` you can also change:

| Constant | Default | Effect |
|---|---|---|
| `CHAR_SIZE` | `9.5` | Character height in px. Lower = more detail, higher = chunkier |
| `RAMP` | `" .:-~=+*?!7%8@0"` | Characters from lightest to densest |
| `REVEAL_SECONDS` | `3.4` | Length of the opening reveal |

## Tips for the best result

- **Background:** a plain white/light backdrop or a cut-out PNG with transparency works best.
  The background is removed automatically, and loose flyaway hairs over it are kept as faint strokes.
- **Lighting:** an evenly lit face with a clear contrast against the hair.
- **Framing:** head and shoulders, face roughly in the upper middle. Landscape or portrait both work.
- **Size:** around 700–1200 px wide is plenty; bigger photos just make `my-portrait.js` larger.

## Controls

| Do this | What happens |
|---|---|
| Move the mouse | Gentle ripples and a soft spotlight follow the cursor; the eyes follow you |
| Click / tap | A ripple spreads through the portrait |
| `C` | Set-up: click eyes and chin |
| `D` | Show the photo and all settings as green shapes |
| `T` | Switch between dark (colour on black) and paper (colour ink on white) |
| `S` | Save the current frame as a PNG |
| `R` | Replay the reveal |
| Drop a photo | Load a different photo instantly |

## What's alive

- **Cinematic, borderless scene**: fills the window, fades in from black, starts close on the
  eyes and pulls back; the portrait's edges feather into a drifting ASCII backdrop with a beam
  of light, vignette, film grain and a soft glow
- **Decoding reveal**: characters scramble, then settle, from the face outwards
- **Breathing**: the lower body rises, widens slightly and sways
- **Hair in the wind**: only some strands catch the wind (plus loose flyaways), pushed in the
  `wind` direction and settling back, like real hair
- **Flyaway hairs**: thin strands over the background drawn as faint `- / | \ ~` strokes
- **Blinking** and **eyes that follow** your cursor
- **Fingers**: each finger gets a bright core, a dark gap from its neighbour and a glint
- **Shimmer**, dust, cursor ripples and click ripples; respects "reduce motion"

## Share your portrait

- **Privately:** zip the folder (including `my-portrait.js`) and send it. The receiver just
  double-clicks `index.html`.
- **As a web page (GitHub Pages):** a published page is reachable by anyone who has the link, photo
  included, so only do this if you're happy with that. Steps:
  1. Run `start-windows.bat` / `start-mac.command` once, so `my-portrait.js` exists next to `index.html`.
  2. Make sure it gets uploaded. If your repo has a `.gitignore` that lists `my-portrait.js` (or photo
     files), `git add .` silently skips it, and the live page then has no photo. Fix with either
     `git add -f my-portrait.js` or deleting that line from `.gitignore`.
  3. Commit, push, then *Settings → Pages* and deploy from the main branch (root folder).
  4. Wait a minute, then open the page and hard-refresh (Ctrl+Shift+R / Cmd+Shift+R): Pages and
     browsers cache for a few minutes, so an old version can linger.
  5. If you'd rather upload a plain photo instead, name it exactly `photo.jpg` (lowercase; Pages
     treats `Photo.JPG` as a different file) and put it next to `index.html`.
  The page tells you on screen when the photo file didn't make it to the website.

## Files

| File | What it is |
|---|---|
| `index.html` | The page (loads `portrait.js`, then `my-portrait.js` if it exists) |
| `intro.js`, `intro.css` | The Good Morning sunrise intro and its message (edit `CONFIG` in `intro.js`) |
| `start-windows.bat`, `start-mac.command` | Double-click: converts the photo in this folder and opens the page |
| `style.css` | Layout, welcome screen and messages |
| `animated-ascii.js` | Everything else: photo → characters, animation, interaction (commented) |
| `portrait.js` | Default settings, no photo (safe to commit) |
| `my-portrait.js` | *Created by you*: your photo + settings (git-ignored) |
| `tools/embed-photo.js`, `tools/embed_photo.py` | Bake a photo into `my-portrait.js` (Node.js or Python) |

## How it works

1. The photo is drawn onto a tiny hidden canvas, one pixel per character.
2. Each pixel's brightness (with a local-contrast boost) picks a bold character from
   ` .:-~=+*?!7%8@0`: hair becomes light strokes, skin becomes solid `8 @ 0`. Each character
   takes the photo's own colour, and a blurred copy on top makes it glow.
3. The background (transparent, or white connected to the photo's edge) is removed, and the
   characters near the edge fade out over ~60px so there's no visible border.
4. Every frame, each character gets small offsets for breathing, hair, cursor and ripples; eye
   characters are swapped to move the pupils and close the lids.

## License

[MIT](LICENSE): free to use, change and share.
