/**
 * AR.dev — certificates.js
 * Endless certificate carousel (original layout, now loops forever).
 *
 * - The 8 slides are written once in about.html. This script adds a full
 *   copy before and after them, so after the last certificate comes the
 *   first one again, sliding in the same direction (and the same going back).
 * - Whenever a slide settles on a copy, the track silently jumps to the
 *   matching real slide, so the loop never ends and never visibly rewinds.
 * - Touch/trackpad scrolling, arrows, dots and keyboard navigation work.
 * - Autoplay pauses for hover, focus, touch, hidden tabs and reduced motion.
 * - Grouped document views and the full-size preview dialog still work.
 */

(() => {
  "use strict";

  const init = () => {
    const root = document.querySelector("[data-cert-carousel]");
    if (!root) return;

    const track = root.querySelector("[data-cert-track]");
    if (!track) return;

    const originals = Array.from(track.querySelectorAll(".cert-slide"));
    if (!originals.length) return;

    const total = originals.length;

    const dotsWrap = root.querySelector("[data-cert-dots]");
    const count = root.querySelector("[data-cert-count]");
    const prev = root.querySelector("[data-cert-prev]");
    const next = root.querySelector("[data-cert-next]");
    const toggle = root.querySelector("[data-cert-toggle]");
    const progress = root.querySelector("[data-cert-progress]");

    const dialog =
      root.querySelector("[data-cert-dialog]") ||
      document.querySelector("[data-cert-dialog]");
    const dialogImg = dialog?.querySelector("[data-cert-dialog-img]");
    const closeDialog = dialog?.querySelector("[data-cert-close]");

    const INTERVAL = 5000;
    const pad = (number) => String(number).padStart(2, "0");

    // ----- Build the endless track: [copy][real slides][copy] -----
    const makeCopy = (slide) => {
      const clone = slide.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("inert", "");
      return clone;
    };

    const before = originals.map(makeCopy);
    const after = originals.map(makeCopy);
    before.forEach((clone) => track.insertBefore(clone, originals[0]));
    after.forEach((clone) => track.appendChild(clone));

    const all = [...before, ...originals, ...after];

    // Index inside `all`. Real slides live at total … 2*total-1.
    let index = total;
    let timer = 0;
    let settleTimer = 0;
    let paused = false;
    let inView = false;
    let viewTimers = [];
    let cycleSlide = index % total;

    let userWantsPlay = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    const logical = (i) => ((i % total) + total) % total;

    // ----- Dots -----
    const dots = dotsWrap
      ? originals.map((slide, i) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.setAttribute("role", "tab");
          dot.setAttribute("aria-label", `Certificate ${i + 1} of ${total}`);
          dot.addEventListener("click", () => {
            goTo(total + i);
            restart();
          });
          dotsWrap.appendChild(dot);
          return dot;
        })
      : [];

    const render = () => {
      const current = logical(index);

      dots.forEach((dot, i) => {
        dot.setAttribute("aria-selected", String(i === current));
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });

      if (count) {
        count.textContent = `${pad(current + 1)} / ${pad(total)}`;
      }
    };

    // ----- Positioning -----
    const leftOf = (i) => all[i].offsetLeft - all[0].offsetLeft;

    const goTo = (requestedIndex, behavior = "smooth") => {
      index = Math.max(0, Math.min(all.length - 1, requestedIndex));
      track.scrollTo({ left: leftOf(index), behavior });
      render();
    };

    // Silent jump from a copy to the matching real slide
    const jumpTo = (i) => {
      track.style.scrollSnapType = "none";
      track.scrollTo({ left: leftOf(i), behavior: "instant" });
      index = i;
      window.requestAnimationFrame(() => {
        track.style.scrollSnapType = "";
      });
    };

    const normalize = () => {
      if (index < total || index >= total * 2) {
        jumpTo(total + logical(index));
        render();
      }
    };

    const findNearestSlide = () => {
      const position = track.scrollLeft;
      return all.reduce(
        (best, slide, i) =>
          Math.abs(leftOf(i) - position) < Math.abs(leftOf(best) - position)
            ? i
            : best,
        0,
      );
    };

    // Track scrolling (touch, trackpad, arrows, autoplay)
    track.addEventListener(
      "scroll",
      () => {
        const nearest = findNearestSlide();

        if (nearest !== index) {
          index = nearest;
          render();
          restart();
        }

        // Once movement stops, hop back into the real set of slides
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(normalize, 140);
      },
      { passive: true },
    );

    prev?.addEventListener("click", () => {
      normalize();
      goTo(index - 1);
      restart();
    });

    next?.addEventListener("click", () => {
      normalize();
      goTo(index + 1);
      restart();
    });

    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        normalize();
        goTo(index + 1);
        restart();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        normalize();
        goTo(index - 1);
        restart();
      }
    });

    // ----- Document views (certificate / scorecard / badge) -----
    const current = originals.map(() => 0);

    // Applies to the real slide and its two copies so they never disagree
    const setView = (slideNumber, view) => {
      [0, 1, 2].forEach((set) => {
        const slide = all[set * total + slideNumber];
        const main = slide.querySelector("[data-cert-main]");
        const buttons = Array.from(
          slide.querySelectorAll(".cert-views button"),
        );
        const button = buttons[view];
        if (!button || !main) return;

        main.src = button.dataset.src;
        main.alt = button.dataset.alt || main.alt;

        buttons.forEach((other) => {
          const active = other === button;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });
      });

      current[slideNumber] = view;
    };

    // Delegated, so the copies work too
    track.addEventListener("click", (event) => {
      const viewButton = event.target.closest(".cert-views button");

      if (viewButton) {
        const slide = viewButton.closest(".cert-slide");
        const slideNumber = logical(all.indexOf(slide));
        const view = Array.from(
          slide.querySelectorAll(".cert-views button"),
        ).indexOf(viewButton);

        setView(slideNumber, view);
        restart();
        return;
      }

      const zoom = event.target.closest("[data-cert-zoom]");
      if (!zoom) return;

      const img = zoom.querySelector("img");
      if (!img) return;

      if (dialog && dialogImg && typeof dialog.showModal === "function") {
        dialogImg.src = img.currentSrc || img.src;
        dialogImg.alt = img.alt;
        dialog.showModal();
        setPaused(true);
      } else {
        window.open(img.currentSrc || img.src, "_blank", "noopener");
      }
    });

    // ----- Autoplay (always forward, forever) -----
    const stopTimer = () => {
      window.clearTimeout(timer);
      viewTimers.forEach((id) => window.clearTimeout(id));
      viewTimers = [];
      if (progress) progress.classList.remove("is-running");
    };

    const restart = () => {
      stopTimer();

      const here = logical(index);

      if (cycleSlide !== here) {
        setView(cycleSlide, 0);
        cycleSlide = here;
      }

      if (!userWantsPlay || paused || !inView || total < 2) return;

      if (progress) {
        void progress.offsetWidth;
        progress.classList.add("is-running");
      }

      const views =
        originals[here].querySelectorAll(".cert-views button").length;

      for (let view = current[here] + 1; view < views; view++) {
        viewTimers.push(
          window.setTimeout(
            () => setView(here, view),
            (INTERVAL * view) / views,
          ),
        );
      }

      timer = window.setTimeout(() => {
        normalize();
        goTo(index + 1);
        restart();
      }, INTERVAL);
    };

    const setPaused = (value) => {
      if (paused === value) return;
      paused = value;
      restart();
    };

    const paintToggle = () => {
      if (!toggle) return;
      toggle.setAttribute("aria-pressed", String(!userWantsPlay));
      toggle.setAttribute(
        "aria-label",
        userWantsPlay
          ? "Pause automatic slideshow"
          : "Play automatic slideshow",
      );
    };

    toggle?.addEventListener("click", () => {
      userWantsPlay = !userWantsPlay;
      paintToggle();
      restart();
    });

    root.addEventListener("mouseenter", () => setPaused(true));
    root.addEventListener("mouseleave", () => setPaused(false));
    root.addEventListener("focusin", () => setPaused(true));
    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) setPaused(false);
    });

    root.addEventListener("touchstart", () => setPaused(true), {
      passive: true,
    });
    root.addEventListener(
      "touchend",
      () => {
        window.setTimeout(() => setPaused(false), 2500);
      },
      { passive: true },
    );

    document.addEventListener("visibilitychange", () => {
      setPaused(document.hidden);
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          restart();
        },
        { threshold: 0.15 },
      );
      observer.observe(root);
    } else {
      inView = true;
    }

    if (dialog && closeDialog) {
      dialog.addEventListener("close", () => setPaused(false));
      closeDialog.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
    }

    window.addEventListener("resize", () => {
      goTo(index, "auto");
    });

    // ----- Start on the first real slide -----
    root.style.setProperty("--cert-interval", `${INTERVAL}ms`);

    render();
    paintToggle();
    goTo(total, "auto");
    restart();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
