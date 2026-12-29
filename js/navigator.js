(function (global) {
  "use strict";

  const namespace = (global.HerbariumPantograph = global.HerbariumPantograph || {});

  class ScreenNavigator {
    constructor(rootSelector, options = {}) {
      this.root = document.querySelector(rootSelector);
      if (!this.root) {
        throw new Error(`UI layer root not found: ${rootSelector}`);
      }

      this.screens = new Map();
      this.root.querySelectorAll("[data-screen]").forEach((el) => {
        const id = el.getAttribute("data-screen");
        this.screens.set(id, el);
      });

      this.currentScreen = null;
      this.history = [];
      this.onChange = typeof options.onChange === "function" ? options.onChange : null;

      this._handleClick = this._handleClick.bind(this);
      this._handleKeyDown = this._handleKeyDown.bind(this);

      this.root.addEventListener("click", this._handleClick);
      document.addEventListener("keydown", this._handleKeyDown);
    }

    _handleClick(event) {
      const navBtn = event.target.closest("[data-nav]");
      if (navBtn && this.root.contains(navBtn)) {
        const target = navBtn.getAttribute("data-nav");
        if (target === "back") {
          this.back();
        } else {
          this.goTo(target);
        }
      }
    }

    _handleKeyDown(event) {
      if (event.key === "Escape" && this.currentScreen && this.currentScreen !== "menu") {
        event.preventDefault();
        this.back();
      }
    }

    goTo(screenId, options = {}) {
      if (!this.screens.has(screenId)) {
        console.warn(`Unknown screen: ${screenId}`);
        return false;
      }

      const prevScreen = this.currentScreen;
      if (prevScreen === screenId) {
        return true;
      }

      if (prevScreen && !options.replace) {
        this.history.push(prevScreen);
      }

      this.screens.forEach((el, id) => {
        const active = id === screenId;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-hidden", active ? "false" : "true");
      });

      this.currentScreen = screenId;

      if (options.focus !== false) {
        const activeEl = this.screens.get(screenId);
        const focusTarget = activeEl.querySelector("[data-autofocus], button:not(:disabled), input, select");
        if (focusTarget) {
          focusTarget.focus({ preventScroll: true });
        }
      }

      if (this.onChange) {
        this.onChange(screenId, prevScreen);
      }

      return true;
    }

    back() {
      const previous = this.history.pop() || "menu";
      return this.goTo(previous, { replace: true });
    }

    getCurrent() {
      return this.currentScreen;
    }

    destroy() {
      this.root.removeEventListener("click", this._handleClick);
      document.removeEventListener("keydown", this._handleKeyDown);
    }
  }

  namespace.ScreenNavigator = ScreenNavigator;
})(window);
