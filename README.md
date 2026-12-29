<<<<<<< HEAD
# Herbarium Pantograph

## Phase 1 — Project Foundation

Initial web game foundation built with plain HTML5, CSS3, and JavaScript.

### Project Structure

```text
herbarium pantograph/
├── index.html          # Main entry point with game container & <canvas>
├── css/
│   └── style.css       # Full-viewport centering & 16:9 container styling
├── js/
│   ├── config.js       # Logical resolution (1280×720) & theme constants
│   ├── canvas.js       # HiDPI canvas setup, responsive scaling, coordinate mapping
│   └── main.js         # App bootstrap & Phase 1 calibration guide rendering
├── assets/
│   ├── audio/          # Placeholder for sound effects & music
│   ├── data/           # Placeholder for specimen/level data
│   └── images/         # Placeholder for sprites & textures
└── README.md
```

### Canvas Setup

- **Element**: Standard HTML5 `<canvas>` (`#game-canvas`) inside `#game-container`.
- **Logical Resolution**: `1280 × 720` (16:9 aspect ratio).
- **Scaling**: Responsive fit within the viewport with DPR-aware backing resolution (clamped to `MAX_DPR = 2`). All drawing operates in exact `0..1280 × 0..720` logical coordinates.
- **Coordinate Conversion**: `canvasManager.clientToLogical(clientX, clientY)` maps pointer events directly into logical canvas coordinates.

### Running Locally

Open `index.html` directly in a modern browser, or serve the folder over HTTP (for example, `python -m http.server 8000` and visit `http://localhost:8000`).
=======
# herbarium-pantograph
>>>>>>> 251d2938bffeb244b973e3331e3ab3b376e60293
