// Settings for your portrait. All positions are fractions of the photo:
// x: 0 = left edge, 1 = right edge   y: 0 = top, 1 = bottom.
//
// Easiest way to fill these in: open the page once, press C and click
// the left eye, right eye, and chin. The page prints the numbers to paste here.
// Press D any time to see these shapes drawn over your photo.
window.PORTRAIT_SETTINGS = {
  // Eye centres and sizes, used for blinking and eyes that follow the cursor.
  eyes: [
    { x: 0.40, y: 0.36, w: 0.07, h: 0.04 },
    { x: 0.56, y: 0.36, w: 0.07, h: 0.04 }
  ],
  // Rough face oval (centre and half-size). Dark areas outside it are treated as hair.
  face: { x: 0.48, y: 0.45, w: 0.16, h: 0.28 },
  // Which way the wind blows the hair: x 1 = to the right, -1 = to the left; y -0.2 = slightly up.
  wind: { x: 1, y: -0.2 },
  // Optional: dark clothing areas (polygons) so they breathe instead of blowing like hair.
  // Example: [[[0.05, 0.88], [0.20, 0.87], [0.25, 1.0], [0.05, 1.0]]]
  body: [],
  // Optional: if a hand is visible, its outline (polygon)...
  hand: [],
  // ...and each finger as a line from knuckle to fingertip, e.g. [[0.23, 0.55], [0.26, 0.49], [0.29, 0.46]]
  fingers: []
};

// Replace this with your backend image path or full URL
window.PORTRAIT_SRC = "/uploads/photo.jpg";