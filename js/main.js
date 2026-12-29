(function (global) {
  "use strict";

  const namespace = (global.HerbariumPantograph = global.HerbariumPantograph || {});

  class HerbariumApp {
    constructor(config, CanvasManager) {
      this.config = config;
      this.canvasManager = new CanvasManager(config, "#game-container", "#game-canvas");
      this.canvasManager.onResize(() => this.render());
    }

    start() {
      this.render();
    }

    render() {
      const { ctx, logicalWidth: width, logicalHeight: height } = this.canvasManager;
      const { PALETTE, SAFE_MARGIN, SHOW_FOUNDATION_GUIDE } = this.config;

      this.canvasManager.clear(PALETTE.paper);

      // Subtle paper vignette
      const vignette = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.25,
        width / 2,
        height / 2,
        width * 0.62
      );
      vignette.addColorStop(0, "rgba(255, 252, 245, 0.35)");
      vignette.addColorStop(1, "rgba(205, 193, 166, 0.32)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      if (!SHOW_FOUNDATION_GUIDE) {
        return;
      }

      this._drawGrid(ctx, width, height, PALETTE);
      this._drawRegistrationMarks(ctx, width, height, SAFE_MARGIN, PALETTE);
      this._drawCenterMark(ctx, width / 2, height / 2, PALETTE);
      this._drawTitlePlate(ctx, width / 2, height / 2, PALETTE);
      this._drawMetricsBar(ctx, width, height, SAFE_MARGIN, PALETTE);
    }

    _drawGrid(ctx, width, height, palette) {
      const minor = 40;
      const major = 160;

      ctx.save();
      ctx.lineWidth = 1;

      // Minor grid lines
      ctx.strokeStyle = palette.gridMinor;
      ctx.beginPath();
      for (let x = minor; x < width; x += minor) {
        if (x % major === 0) continue;
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = minor; y < height; y += minor) {
        if (y % major === 0) continue;
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Major grid lines
      ctx.strokeStyle = palette.gridMajor;
      ctx.beginPath();
      for (let x = major; x < width; x += major) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = major; y < height; y += major) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
      ctx.restore();
    }

    _drawRegistrationMarks(ctx, width, height, margin, palette) {
      const tick = 18;
      const innerX = margin;
      const innerY = margin;
      const innerW = width - margin * 2;
      const innerH = height - margin * 2;

      ctx.save();
      // Dashed safe-area guide
      ctx.strokeStyle = palette.guideLine;
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(innerX + 0.5, innerY + 0.5, innerW, innerH);
      ctx.setLineDash([]);

      // Solid brass outer plate rule
      ctx.strokeStyle = palette.brassSoft;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(18.5, 18.5, width - 37, height - 37);

      // Corner crop marks
      ctx.strokeStyle = palette.brass;
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Top-left
      ctx.moveTo(innerX - tick, innerY);
      ctx.lineTo(innerX + tick, innerY);
      ctx.moveTo(innerX, innerY - tick);
      ctx.lineTo(innerX, innerY + tick);
      // Top-right
      ctx.moveTo(innerX + innerW - tick, innerY);
      ctx.lineTo(innerX + innerW + tick, innerY);
      ctx.moveTo(innerX + innerW, innerY - tick);
      ctx.lineTo(innerX + innerW, innerY + tick);
      // Bottom-left
      ctx.moveTo(innerX - tick, innerY + innerH);
      ctx.lineTo(innerX + tick, innerY + innerH);
      ctx.moveTo(innerX, innerY + innerH - tick);
      ctx.lineTo(innerX, innerY + innerH + tick);
      // Bottom-right
      ctx.moveTo(innerX + innerW - tick, innerY + innerH);
      ctx.lineTo(innerX + innerW + tick, innerY + innerH);
      ctx.moveTo(innerX + innerW, innerY + innerH - tick);
      ctx.lineTo(innerX + innerW, innerY + innerH + tick);
      ctx.stroke();

      // Logical coordinate corner tags
      ctx.fillStyle = palette.inkMuted;
      ctx.font = '12px ui-monospace, "Cascadia Mono", Consolas, monospace';
      ctx.textBaseline = "bottom";
      ctx.textAlign = "left";
      ctx.fillText("(0, 0)", 26, 36);
      ctx.textAlign = "right";
      ctx.fillText(`(${width}, 0)`, width - 26, 36);
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      ctx.fillText(`(0, ${height})`, 26, height - 36);
      ctx.textAlign = "right";
      ctx.fillText(`(${width}, ${height})`, width - 26, height - 36);
      ctx.restore();
    }

    _drawCenterMark(ctx, cx, cy, palette) {
      ctx.save();
      ctx.strokeStyle = palette.brassSoft;
      ctx.lineWidth = 1.25;

      ctx.beginPath();
      ctx.arc(cx, cy, 170, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 186, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = palette.guideLine;
      ctx.beginPath();
      ctx.moveTo(cx - 220, cy + 0.5);
      ctx.lineTo(cx + 220, cy + 0.5);
      ctx.moveTo(cx + 0.5, cy - 220);
      ctx.lineTo(cx + 0.5, cy + 220);
      ctx.stroke();
      ctx.restore();
    }

    _drawTitlePlate(ctx, cx, cy, palette) {
      const plateW = 540;
      const plateH = 148;
      const x = cx - plateW / 2;
      const y = cy - plateH / 2;

      ctx.save();
      ctx.fillStyle = "rgba(243, 237, 224, 0.92)";
      ctx.fillRect(x, y, plateW, plateH);

      ctx.strokeStyle = palette.brass;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 0.5, y + 0.5, plateW, plateH);

      ctx.strokeStyle = palette.brassSoft;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 6.5, y + 6.5, plateW - 12, plateH - 12);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillStyle = palette.ink;
      ctx.font = '600 32px Georgia, "Times New Roman", serif';
      ctx.fillText(this.config.TITLE.toUpperCase(), cx, cy - 18);

      ctx.fillStyle = palette.sage;
      ctx.font = '15px system-ui, -apple-system, "Segoe UI", sans-serif';
      ctx.fillText("PHASE 1  ·  PROJECT FOUNDATION", cx, cy + 20);

      ctx.fillStyle = palette.inkMuted;
      ctx.font = '13px ui-monospace, "Cascadia Mono", Consolas, monospace';
      ctx.fillText("1280 × 720 logical space  ·  Center (640, 360)", cx, cy + 46);
      ctx.restore();
    }

    _drawMetricsBar(ctx, width, height, margin, palette) {
      const m = this.canvasManager.getMetrics();
      const summary =
        `Logical: ${m.logicalWidth}×${m.logicalHeight} (16:9)   |   ` +
        `Display: ${m.cssWidth}×${m.cssHeight}px   |   ` +
        `Scale: ${(m.scale * 100).toFixed(0)}%   |   ` +
        `DPR: ${m.dpr.toFixed(2).replace(/\.00$/, "")}`;

      ctx.save();
      ctx.fillStyle = palette.inkMuted;
      ctx.font = '13px ui-monospace, "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(summary, width / 2, height - margin + 16);
      ctx.restore();
    }
  }

  function bootstrap() {
    if (!namespace.CONFIG || !namespace.CanvasManager) {
      throw new Error("Required modules (config.js, canvas.js) failed to load.");
    }
    const app = new HerbariumApp(namespace.CONFIG, namespace.CanvasManager);
    namespace.app = app;
    app.start();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
  } else {
    bootstrap();
  }
})(window);
