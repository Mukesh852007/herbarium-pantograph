(function (global) {
  "use strict";

  const namespace = (global.HerbariumPantograph = global.HerbariumPantograph || {});

  const STORAGE_KEY = "herbarium_pantograph_settings_v1";

  namespace.LEVELS = Object.freeze([
    {
      id: "plate-1",
      plate: "Plate I",
      name: "Silver Birch Leaf",
      latin: "Betula pendula",
      ratio: "1 : 1",
      difficulty: "Novice",
      note: "Balanced serrations make this the conservatory's first calibration study.",
      unlocked: true
    },
    {
      id: "plate-2",
      plate: "Plate II",
      name: "Field Fern Frond",
      latin: "Dryopteris filix-mas",
      ratio: "1 : 1.5",
      difficulty: "Apprentice",
      note: "Repeating pinnae reward steady pivots along the central rachis.",
      unlocked: true
    },
    {
      id: "plate-3",
      plate: "Plate III",
      name: "Ginkgo Fan",
      latin: "Ginkgo biloba",
      ratio: "1 : 2",
      difficulty: "Apprentice",
      note: "Wide dichotomous veins sweep smoothly from a slender petiole.",
      unlocked: true
    },
    {
      id: "plate-4",
      plate: "Plate IV",
      name: "White Oak",
      latin: "Quercus alba",
      ratio: "2 : 1",
      difficulty: "Journeyman",
      note: "Deep rounded lobes test pantograph reduction and fine corner control.",
      unlocked: true
    },
    {
      id: "plate-5",
      plate: "Plate V",
      name: "Japanese Maple",
      latin: "Acer palmatum",
      ratio: "1 : 2",
      difficulty: "Master",
      note: "Seven slender, pointed lobes demand crisp transitions at every sinus.",
      unlocked: false
    },
    {
      id: "plate-6",
      plate: "Plate VI",
      name: "Pressed Orchid",
      latin: "Orchis mascula",
      ratio: "1.5 : 1",
      difficulty: "Archivist",
      note: "Delicate petals reserved for the conservatory's senior botanical drafters.",
      unlocked: false
    }
  ]);

  namespace.DEFAULT_SETTINGS = Object.freeze({
    masterVolume: 70,
    sfxEnabled: true,
    showGrid: true,
    showCoords: true,
    reducedMotion: false,
    paperTone: "parchment"
  });

  namespace.PAPER_TONES = Object.freeze({
    parchment: {
      paper: "#f3ede0",
      vignetteInner: "rgba(255, 252, 245, 0.35)",
      vignetteOuter: "rgba(205, 193, 166, 0.34)",
      ink: "#263028",
      inkMuted: "#5c685e"
    },
    vellum: {
      paper: "#efe6cf",
      vignetteInner: "rgba(255, 248, 224, 0.35)",
      vignetteOuter: "rgba(191, 173, 132, 0.38)",
      ink: "#2d281f",
      inkMuted: "#685e4b"
    },
    slate: {
      paper: "#e4e9e4",
      vignetteInner: "rgba(244, 248, 244, 0.35)",
      vignetteOuter: "rgba(164, 178, 166, 0.34)",
      ink: "#1f2922",
      inkMuted: "#4e5e52"
    }
  });

  namespace.loadSettings = function loadSettings() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...namespace.DEFAULT_SETTINGS };
      const parsed = JSON.parse(raw);
      return {
        ...namespace.DEFAULT_SETTINGS,
        ...parsed,
        paperTone: namespace.PAPER_TONES[parsed.paperTone] ? parsed.paperTone : "parchment"
      };
    } catch {
      return { ...namespace.DEFAULT_SETTINGS };
    }
  };

  namespace.saveSettings = function saveSettings(settings) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  };
})(window);
