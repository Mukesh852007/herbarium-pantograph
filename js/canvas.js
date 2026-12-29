(function (global) {
  "use strict";

  const namespace = (global.HerbariumPantograph = global.HerbariumPantograph || {});

  class CanvasManager {
    constructor(config, containerSelector, canvasSelector) {
      this.config = config;
      this.container = document.querySelector(containerSelector);
      this.canvas = document.querySelector(canvasSelector);

      if (!this.container) {
        throw new Error(`Game container not found: ${containerSelector}`);
      }
      if (!this.canvas) {
        throw new Error(`Game canvas not found: ${canvasSelector}`);
      }

      this.ctx = this.canvas.getContext("2d", { alpha: false });
      if (!this.ctx) {
        throw new Error("Could not initialize 2D canvas rendering context.");
      }

      this.logicalWidth = config.LOGICAL_WIDTH;
      this.logicalHeight = config.LOGICAL_HEIGHT;
      this.dpr = 1;
      this.cssWidth = this.logicalWidth;
      this.cssHeight = this.logicalHeight;
      this.scale = 1;
      this.onResizeCallback = null;

      this._handleResize = this._handleResize.bind(this);
      this.resizeObserver = null;

      this.updateSize();
      this._bindResizeListeners();
    }

    _bindResizeListeners() {
      window.addEventListener("resize", this._handleResize);
      if (this.container.parentElement && typeof ResizeObserver === "function") {
        this.resizeObserver = new ResizeObserver(this._handleResize);
        this.resizeObserver.observe(this.container.parentElement);
      }
    }

    _handleResize() {
      const changed = this.updateSize();
      if (changed && typeof this.onResizeCallback === "function") {
        this.onResizeCallback(this.getMetrics());
      }
    }

    onResize(callback) {
      this.onResizeCallback = callback;
    }

    updateSize() {
      const padding = this.config.VIEWPORT_PADDING * 2;
      const parent = this.container.parentElement;
      const availWidth = Math.max(1, (parent ? parent.clientWidth : window.innerWidth) - padding);
      const availHeight = Math.max(1, (parent ? parent.clientHeight : window.innerHeight) - padding);

      const scale = Math.min(availWidth / this.logicalWidth, availHeight / this.logicalHeight);
      const cssWidth = Math.floor(this.logicalWidth * scale);
      const cssHeight = Math.floor(this.logicalHeight * scale);
      const dpr = Math.min(window.devicePixelRatio || 1, this.config.MAX_DPR);

      const backingWidth = Math.round(this.logicalWidth * dpr);
      const backingHeight = Math.round(this.logicalHeight * dpr);

      const changed =
        cssWidth !== this.cssWidth ||
        cssHeight !== this.cssHeight ||
        dpr !== this.dpr ||
        this.canvas.width !== backingWidth ||
        this.canvas.height !== backingHeight;

      this.scale = scale;
      this.cssWidth = cssWidth;
      this.cssHeight = cssHeight;
      this.dpr = dpr;

      this.container.style.width = `${cssWidth}px`;
      this.container.style.height = `${cssHeight}px`;

      if (this.canvas.width !== backingWidth || this.canvas.height !== backingHeight) {
        this.canvas.width = backingWidth;
        this.canvas.height = backingHeight;
      }

      // Normalize drawing coordinates to the exact 1280×720 logical space
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.ctx.imageSmoothingEnabled = true;

      return changed;
    }

    clear(color) {
      this.ctx.fillStyle = color || this.config.PALETTE.paper;
      this.ctx.fillRect(0, 0, this.logicalWidth, this.logicalHeight);
    }

    clientToLogical(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * this.logicalWidth,
        y: ((clientY - rect.top) / rect.height) * this.logicalHeight
      };
    }

    getMetrics() {
      return {
        logicalWidth: this.logicalWidth,
        logicalHeight: this.logicalHeight,
        cssWidth: this.cssWidth,
        cssHeight: this.cssHeight,
        dpr: this.dpr,
        scale: this.scale
      };
    }

    destroy() {
      window.removeEventListener("resize", this._handleResize);
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
    }
  }

  namespace.CanvasManager = CanvasManager;
})(window);
