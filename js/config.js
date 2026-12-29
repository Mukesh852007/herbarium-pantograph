(function (global) {
  "use strict";

  const namespace = (global.HerbariumPantograph = global.HerbariumPantograph || {});

  const LOGICAL_WIDTH = 1280;
  const LOGICAL_HEIGHT = 720;

  namespace.CONFIG = Object.freeze({
    TITLE: "Herbarium Pantograph",
    PHASE: "Phase 1 — Project Foundation",
    LOGICAL_WIDTH,
    LOGICAL_HEIGHT,
    ASPECT_RATIO: LOGICAL_WIDTH / LOGICAL_HEIGHT,
    VIEWPORT_PADDING: 16,
    SAFE_MARGIN: 48,
    MAX_DPR: 2,
    SHOW_FOUNDATION_GUIDE: true,
    PALETTE: Object.freeze({
      paper: "#f3ede0",
      paperEdge: "#e5dcc8",
      ink: "#263028",
      inkMuted: "#5c685e",
      gridMinor: "rgba(63, 79, 66, 0.08)",
      gridMajor: "rgba(63, 79, 66, 0.16)",
      sage: "#4d6b53",
      brass: "#9a7638",
      brassSoft: "rgba(154, 118, 56, 0.28)",
      guideLine: "rgba(77, 107, 83, 0.35)"
    })
  });
})(window);
