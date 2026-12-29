/*
 * Good Morning intro
 * ------------------
 * A short cinematic opening for the ASCII portrait: a night sky turns to sunrise, a message
 * writes itself, and when you tap "Come see" the sun's light floods the screen and melts into
 * the animated portrait. Plain JavaScript, nothing is loaded from the internet.
 *
 * It only talks to animated-ascii.js through `window.AsciiPortrait.start()`.
 * Delete the <script src="intro.js"> line in index.html and the portrait opens directly instead.
 */
(() => {
  "use strict";

  // The portrait keeps its canvas blank until this intro hands over to it.
  window.ASCII_PORTRAIT_HOLD = true;

  /* ================= EDIT THESE ================= */
  const CONFIG = {
    name: "Rashmi",                 // shown big under "Good Morning,". Use "" to hide.
    hindi: "सुप्रभात",
    greeting: "Good Morning,",
    lines: [
      "The sun woke up a little earlier today, just so it could find you first.",
      "I hope this morning is gentle with you, that the small things go right and the big things wait their turn.",
      "आज की हर किरण तुम्हारे नाम।",
      "So I made you something, out of nothing but letters.",   // the last line is shown in gold italics
    ],
    button: "Come see ✦",
    caption: "",                   // "" = "Good morning, <name> ✦"
    hint: "Move your cursor. Tap anywhere.",
  };
  /* ============================================== */

  const $ = (id) => document.getElementById(id);
  const stage = $("stage");
  if (!stage) { window.ASCII_PORTRAIT_HOLD = false; return; }   // no intro markup: open the portrait directly

  const hindi = $("hindi"), title = $("title"), nameEl = $("name"), orn = $("orn"),
        linesBox = $("lines"), btn = $("enter"), caption = $("caption"), cap = $("cap"),
        hint = $("hint"), again = $("again");

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speed = reduce ? 0.35 : 1;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- build the scene ---------- */
  const starsBox = $("stars");
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("span"), size = rnd(1, 2.6);
    s.className = "star";
    s.style.cssText = `left:${rnd(0, 100)}%;top:${rnd(0, 58)}%;width:${size}px;height:${size}px;` +
                      `--d:${rnd(2, 5)}s;--delay:${rnd(0, 4)}s`;
    starsBox.appendChild(s);
  }
  const dust = $("dust");
  for (let i = 0; i < 34; i++) {
    const m = document.createElement("span"), size = rnd(2, 6);
    m.className = "mote";
    m.style.cssText = `left:${rnd(0, 100)}%;width:${size}px;height:${size}px;` +
                      `--t:${rnd(12, 24)}s;--delay:${-rnd(0, 24)}s;--dx:${rnd(-60, 60)}px`;
    dust.appendChild(m);
  }

  // Write a heading letter by letter (each letter fades in a little after the one before).
  function splitLetters(el, text) {
    el.setAttribute("aria-label", text);
    let i = 0;
    text.split(" ").forEach((word, wi, all) => {
      const w = document.createElement("span");
      w.className = "w";
      w.setAttribute("aria-hidden", "true");
      [...word].forEach((ch) => {
        const c = document.createElement("span");
        c.className = "ch";
        c.style.setProperty("--i", i++);
        c.textContent = ch;
        w.appendChild(c);
      });
      el.appendChild(w);
      if (wi < all.length - 1) { el.appendChild(document.createTextNode(" ")); i++; }
    });
  }

  hindi.textContent = CONFIG.hindi;
  splitLetters(title, CONFIG.greeting);
  if (CONFIG.name) { splitLetters(nameEl, CONFIG.name); nameEl.hidden = false; }
  btn.textContent = CONFIG.button;

  const lineEls = CONFIG.lines.map((text) => {
    const p = document.createElement("p");
    p.className = "fade";
    p.textContent = text;
    linesBox.appendChild(p);
    return p;
  });

  cap.textContent = CONFIG.caption || (CONFIG.name ? `Good morning, ${CONFIG.name} ✦` : "Good morning ✦");
  hint.textContent = CONFIG.hint;

  /* ---------- timeline ---------- */
  let timers = [], leaving = false;
  const later = (fn, ms, scaled = true) => timers.push(setTimeout(fn, scaled ? ms * speed : ms));
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  const showables = [hindi, title, orn, ...(CONFIG.name ? [nameEl] : []), ...lineEls];

  function enableButton() {
    btn.disabled = false;
    btn.classList.add("show");
    try { btn.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  function play() {
    later(() => stage.classList.add("is-dawn"), 300);
    later(() => hindi.classList.add("show"), 2200);
    later(() => title.classList.add("show"), 2800);
    if (CONFIG.name) later(() => nameEl.classList.add("show"), 3900);
    later(() => orn.classList.add("show"), 5300);
    const first = 6000, gap = 1800;
    lineEls.forEach((p, i) => later(() => p.classList.add("show"), first + i * gap));
    later(enableButton, first + lineEls.length * gap + 400);
  }

  // Tap anywhere while the message is still writing itself to jump to the end of it.
  stage.addEventListener("click", () => {
    if (leaving || !btn.disabled) return;
    clearTimers();
    stage.classList.add("is-dawn");
    showables.forEach((el) => el.classList.add("show"));
    enableButton();
  });

  /* ---------- hand-over: light floods the screen, then melts into the portrait ---------- */
  const FLOOD = 1700, FADE = 2400;
  btn.addEventListener("click", () => {
    if (btn.disabled || leaving) return;
    leaving = true;
    btn.disabled = true;
    clearTimers();
    stage.classList.add("is-dawn", "is-leaving");

    later(() => {
      if (window.AsciiPortrait) window.AsciiPortrait.start();   // the characters start decoding
      stage.classList.add("is-gone");                            // while the light fades away
    }, FLOOD, false);
    later(() => { stage.hidden = true; }, FLOOD + FADE, false);
    later(showCaption, FLOOD + 6200, false);                     // after the reveal has settled
  });

  function showCaption() {
    caption.hidden = false;
    again.hidden = false;
    void caption.offsetWidth;                                    // let the fade-in run
    caption.classList.add("show");
    again.classList.add("show");
    later(() => hint.classList.add("show"), 2600, false);
  }
  again.addEventListener("click", () => location.reload());

  play();
})();
