/**
 * AR.dev — loader.js
 * Page loader and page transitions. Loaded first on every page.
 *
 * One loading engine, two presentations:
 *
 *   1. FIRST VISIT of a session: the full loader card.
 *   2. LATER PAGES: a slim progress bar along the top edge, with the
 *      page held behind the lime transition curtain (`pt-enter`, set
 *      before first paint by the inline script in each <head>).
 *
 * In both, the page is NOT revealed until everything it needs has
 * really loaded:
 *
 *   - web fonts
 *   - EVERY image on the page, including lazy ones and ones in hidden
 *     tabs/dialogs (they are switched to eager and decoded), plus any
 *     image a script adds while loading (MutationObserver + final sweep)
 *   - the GitHub data on the home page
 *   - the page itself (styles, scripts, layout)
 *
 * A failed image is retried (with backoff) before it counts as missing.
 * Instead of one fixed cut-off, a stall watchdog gives up only when
 * nothing has finished for STALL_MS; HARD_MS is the absolute limit.
 * Whatever could not load is listed in the console.
 *
 * PAGE TRANSITIONS: clicking an internal link wipes a lime curtain up
 * over the page, then navigates. The next page opens under the same
 * curtain and lifts it once the gate above has passed.
 *
 * Page data that loads later (see initContributions in pages.js)
 * reports back with an "ardev:contrib-settled" event on document.
 * When the page is ready, "ardev:loader-done" is dispatched.
 */

(() => {
  "use strict";

  /* =========================
     SETTINGS
  ========================= */

  const MIN_MS_FULL = 900; // the full card stays at least this long
  const MIN_MS_SLIM = 300; // the slim bar / curtain, at least this long
  const STALL_MS = 12000; // give up when nothing has finished for this long
  const HARD_MS = 45000; // absolute limit; keep below the CSS failsafes (50s)
  const DATA_MAX_MS = 10000; // slow third-party data (matches the fetch timeout)
  const IMG_RETRIES = 2; // extra attempts for an image that fails
  const RETRY_MS = 500; // backoff base: 500ms, then 1000ms
  const HOLD_MS = 260; // pause on "Ready" before the card lifts
  const EXIT_MS = 800; // keep in sync with .page-loader.is-leaving
  const CURTAIN_MS = 520; // keep in sync with .page-curtain
  const REVEAL_MS = 700; // keep in sync with html.pt-reveal

  const SEEN_KEY = "ardev:loader-seen"; // full loader already shown
  const PT_KEY = "ardev:transition"; // set by a link click; read in <head>

  // Faces the design uses, so "Typefaces" really waits for them.
  const FONT_FACES = [
    '800 1em "Manrope"',
    '700 1em "Manrope"',
    '400 1em "DM Sans"',
    '500 1em "DM Sans"',
    '400 1em "DM Mono"',
  ];

  // How much each task counts toward the bar.
  const WEIGHTS = { fonts: 1.5, images: 2.5, data: 1, page: 2 };

  const html = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const store = {
    get(key) {
      try {
        return sessionStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        sessionStorage.setItem(key, value);
      } catch {
        // Storage unavailable: loader just behaves like a first visit.
      }
    },
  };

  // Deferred scripts all run before DOMContentLoaded, so anything that
  // announces itself to the other scripts waits for it.
  function afterScripts(callback) {
    if (document.readyState === "complete") callback();
    else
      document.addEventListener("DOMContentLoaded", callback, { once: true });
  }

  /* =========================
     PAGE TRANSITIONS
  ========================= */

  let curtain = null;
  let leavingPage = false;

  function leaveTo(href) {
    if (leavingPage) return;
    leavingPage = true;

    store.set(PT_KEY, String(Date.now()));

    curtain = document.createElement("div");
    curtain.className = "page-curtain";
    curtain.setAttribute("aria-hidden", "true");
    document.body.appendChild(curtain);

    // Force a layout so the slide-in actually animates.
    void curtain.offsetWidth;
    curtain.classList.add("is-in");

    window.setTimeout(() => window.location.assign(href), CURTAIN_MS);
  }

  function shouldTransition(event, link) {
    if (event.defaultPrevented || event.button !== 0) return false;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return false;
    }
    if (reduceMotion.matches) return false;
    if (link.target && link.target !== "_self") return false;
    if (link.hasAttribute("download")) return false;

    let url;

    try {
      url = new URL(link.href, window.location.href);
    } catch {
      return false;
    }

    if (!["http:", "https:", "file:"].includes(url.protocol)) return false;
    if (url.origin !== window.location.origin) return false;

    // Same page (in-page #anchors, or a link back to where you are).
    if (
      url.pathname === window.location.pathname &&
      url.search === window.location.search
    ) {
      return false;
    }

    // Files, not pages.
    if (
      /\.(zip|apk|pdf|png|jpe?g|webp|gif|svg|mp4|txt|xml)$/i.test(url.pathname)
    ) {
      return false;
    }

    return true;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest && event.target.closest("a[href]");

    if (!link || !shouldTransition(event, link)) return;

    event.preventDefault();
    leaveTo(link.href);
  });

  // Coming back with the browser's back button can restore this page
  // from memory with the curtain still up. Put everything back.
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;

    leavingPage = false;
    if (curtain) curtain.remove();
    curtain = null;
    html.classList.remove("pt-enter", "pt-reveal");
  });

  // Lift the curtain the previous page dropped (see <head> script).
  function liftEntrance() {
    if (!html.classList.contains("pt-enter")) return;

    window.requestAnimationFrame(() => {
      html.classList.add("pt-reveal");

      window.setTimeout(
        () => html.classList.remove("pt-enter", "pt-reveal"),
        REVEAL_MS + 60,
      );
    });
  }

  /* =========================
     MODE
  ========================= */

  const root = document.getElementById("page-loader");
  const seen = Boolean(store.get(SEEN_KEY));
  const slimClass = html.classList.contains("loader-slim");

  // Full card: first page of a visit that has the card markup.
  // Everything else gets the slim bar. Both run the same gate.
  const full = !slimClass && !seen && Boolean(root);

  try {
    startGate(full);
  } catch (error) {
    console.error("[AR.dev] loader failed", error);
    html.classList.remove("is-loading");
    if (root) root.remove();
    liftEntrance();
  }

  /* =========================
     THE GATE
  ========================= */

  function startGate(full) {
    const t0 = performance.now();
    const minMs = full ? MIN_MS_FULL : MIN_MS_SLIM;
    const page = (root && root.dataset.page) || document.title;
    const live = full ? document.getElementById("page-loader-live") : null;
    const mark = full ? root.querySelector(".page-loader-mark") : null;
    const track = full ? root.querySelector(".pl-track") : null;
    const percent = full ? root.querySelector(".pl-percent") : null;

    if (!full && root) root.remove();

    // Is the page hidden behind something (card or curtain)? Only then
    // is it locked; otherwise (e.g. 404) just the bar runs.
    const covered = full || html.classList.contains("pt-enter");

    let inerted = [];
    let bar = null;
    let barFill = null;

    function unlock() {
      html.classList.remove("is-loading");

      inerted.forEach((element) => element.removeAttribute("inert"));
      inerted = [];
    }

    if (covered) {
      html.classList.add("is-loading");

      // Keyboard and screen-reader users shouldn't reach the page
      // hiding behind the overlay.
      inerted = Array.from(document.body.children).filter(
        (element) =>
          element !== root &&
          !["SCRIPT", "NOSCRIPT", "STYLE"].includes(element.tagName) &&
          !element.hasAttribute("inert"),
      );

      inerted.forEach((element) => element.setAttribute("inert", ""));
    }

    if (full) {
      if (live) live.textContent = `Loading the ${page} page`;
    } else {
      bar = document.createElement("div");
      barFill = document.createElement("span");
      bar.className = "page-progress";
      bar.setAttribute("aria-hidden", "true");
      bar.appendChild(barFill);
      document.body.appendChild(bar);
    }

    /* ---------- Tasks ---------- */

    const tasks = [];
    let lastProgress = t0; // last time anything finished (stall watchdog)

    function makeTask(key, total) {
      const row = full ? root.querySelector(`[data-task="${key}"]`) : null;

      const task = {
        key,
        total,
        done: 0,
        failed: 0,
        note: "",
        row,
        name: row ? row.querySelector(".pl-name") : null,
        state: row ? row.querySelector(".pl-state") : null,
      };

      tasks.push(task);
      paintTask(task);

      return task;
    }

    function paintTask(task) {
      if (!task.row || !task.state) return;

      if (task.name && task.row.dataset.label) {
        task.name.textContent = task.row.dataset.label.replace(
          "{n}",
          String(task.total),
        );
      }

      const finished = task.done >= task.total;
      let text;
      let state = "active";

      if (finished) {
        state = task.failed ? "warn" : "done";

        if (task.note) {
          text = task.note;
        } else if (!task.failed) {
          text = "Ready";
        } else if (task.key === "data") {
          text = "Skipped";
        } else {
          text = `Ready · ${task.failed} missing`;
        }
      } else {
        text = task.total > 1 ? `${task.done} of ${task.total}` : "Fetching";
      }

      task.row.dataset.state = state;
      task.state.textContent = text;
    }

    function advance(task, ok = true, note = "") {
      if (task.done >= task.total) return;

      task.done += 1;
      if (!ok) task.failed += 1;
      if (note) task.note = note;

      lastProgress = performance.now();
      paintTask(task);
    }

    const settled = () => tasks.every((task) => task.done >= task.total);

    // How much has really loaded, 0 to 1. Each task has a weight and
    // contributes its own fraction, so the bar moves per image.
    const WEIGHTS = { fonts: 1.5, images: 2.5, data: 1, page: 2 };

    function realProgress() {
      let done = 0;
      let total = 0;

      tasks.forEach((task) => {
        const weight = WEIGHTS[task.key] || 1;

        done += weight * (task.total ? Math.min(1, task.done / task.total) : 1);
        total += weight;
      });

      return total ? done / total : 1;
    }

    // Gives up on whatever is still pending, so the page can open.
    function giveUp(reason) {
      const pending = tasks.filter((task) => task.done < task.total);

      if (!pending.length) return;

      console.warn(`[AR.dev] loader gave up (${reason}):`, {
        tasks: pending.map((task) => task.key),
        images: missing,
      });

      pending.forEach((task) => {
        task.failed += task.total - task.done;
        task.done = task.total;
        task.note = task.note || "Timed out";
        paintTask(task);
      });
    }

    /* ---------- 1. Fonts ---------- */

    const fonts = makeTask("fonts", 1);

    if (document.fonts && document.fonts.load) {
      Promise.all(
        FONT_FACES.map((face) => document.fonts.load(face).catch(() => [])),
      )
        .then(() => document.fonts.ready)
        .catch(() => {})
        .then(() => advance(fonts));
    } else {
      advance(fonts);
    }

    /* ---------- 2. Every image ----------
       Not just the first screen: lazy images are made eager, hidden
       ones (dialogs, tabs) are included, and each is decoded so the
       reveal doesn't stutter. A failed image is retried before it
       counts as missing. */

    let imageTask = null;
    const watched = new WeakSet();
    const missing = [];

    function trackImage(img) {
      if (watched.has(img)) return false;
      if (root && root.contains(img)) return false;
      if (!img.getAttribute("src") && !img.currentSrc) return false;

      watched.add(img);

      if (imageTask) {
        imageTask.total += 1;
        paintTask(imageTask);
      } else {
        imageTask = makeTask("images", 1);
      }

      lastProgress = performance.now();

      if (img.loading === "lazy") img.loading = "eager";

      watch(img, 0);

      return true;
    }

    function watch(img, attempt) {
      const cleanup = () => {
        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onError);
      };

      const onLoad = () => {
        cleanup();

        const finish = () => advance(imageTask, true);

        if (img.decode) img.decode().then(finish, finish);
        else finish();
      };

      const onError = () => {
        cleanup();

        if (attempt < IMG_RETRIES) {
          window.setTimeout(
            () => retry(img, attempt + 1),
            RETRY_MS * (attempt + 1),
          );
          return;
        }

        missing.push(img.currentSrc || img.src);
        advance(imageTask, false);
      };

      img.addEventListener("load", onLoad);
      img.addEventListener("error", onError);

      if (img.complete) {
        const isSvg = /\.svg(\?|$)/i.test(img.currentSrc || img.src);

        if (img.naturalWidth > 0 || isSvg) onLoad();
        else if (img.getAttribute("src")) onError();
      }
    }

    function retry(img, attempt) {
      if (finished) return;

      const original = img.currentSrc || img.src;

      watch(img, attempt);

      if (img.hasAttribute("srcset")) img.removeAttribute("srcset");

      try {
        const url = new URL(original, window.location.href);

        if (url.protocol === "http:" || url.protocol === "https:") {
          // Bypass a cached failure.
          url.searchParams.set("_r", String(attempt));
          img.src = url.href;
          return;
        }
      } catch {
        // Fall through to the plain reload below.
      }

      img.src = "";
      img.src = original;
    }

    function sweepImages() {
      let added = 0;

      Array.from(document.images).forEach((img) => {
        if (trackImage(img)) added += 1;
      });

      return added;
    }

    sweepImages();

    // Images that scripts add while the gate is open (case studies,
    // certificates, ...).
    const observer =
      "MutationObserver" in window
        ? new MutationObserver((records) => {
            records.forEach((record) => {
              record.addedNodes.forEach((node) => {
                if (node.nodeType !== 1) return;

                if (node.tagName === "IMG") trackImage(node);
                else node.querySelectorAll("img").forEach(trackImage);
              });
            });
          })
        : null;

    if (observer)
      observer.observe(document.body, { childList: true, subtree: true });

    /* ---------- 3. Page data (home page: GitHub contributions) ---------- */

    if (document.getElementById("contrib")) {
      const data = makeTask("data", 1);

      document.addEventListener(
        "ardev:contrib-settled",
        (event) => advance(data, !(event.detail && event.detail.ok === false)),
        { once: true },
      );

      // Third-party data can't hold the page forever. If it hasn't
      // answered by now it's reported honestly as unavailable.
      window.setTimeout(
        () => advance(data, false, "Unavailable right now"),
        DATA_MAX_MS,
      );
    }

    /* ---------- 4. The page itself: styles, scripts, layout ---------- */

    const pageTask = makeTask("page", 1);

    if (document.readyState === "complete") {
      advance(pageTask);
    } else {
      window.addEventListener("load", () => advance(pageTask), { once: true });
    }

    // A row whose task doesn't exist on this page is removed.
    if (full) {
      Array.from(root.querySelectorAll("[data-task]")).forEach((row) => {
        if (!tasks.some((task) => task.row === row)) row.remove();
      });
    }

    /* ---------- Progress ---------- */

    let shown = 0;
    let last = t0;
    let lastWhole = -1;
    let frameId = 0;
    let finished = false;

    function paint(value) {
      const whole = Math.round(value * 100);

      if (full) {
        if (mark) mark.style.setProperty("--p", value.toFixed(4));

        if (track) {
          track.style.setProperty("--p", value.toFixed(4));

          if (whole !== lastWhole) track.setAttribute("aria-valuenow", whole);
        }

        if (percent && whole !== lastWhole) percent.textContent = `${whole}%`;
      } else if (bar) {
        bar.style.setProperty("--p", Math.max(0.04, value).toFixed(3));
      }

      lastWhole = whole;
    }

    function frame(now) {
      const dt = Math.min(64, now - last);
      const elapsed = now - t0;
      const t = Math.min(1, elapsed / minMs);

      last = now;

      // Ease-out: a quick start, a soft landing.
      const byTime = 1 - Math.pow(1 - t, 3);
      const target = Math.min(realProgress(), byTime);

      // Frame-rate independent smoothing. The shown value never goes
      // backwards, even when late images add to the total.
      if (target > shown) {
        shown += (target - shown) * (1 - Math.exp(-dt / 110));

        if (target - shown < 0.0015) shown = target;
      }

      paint(shown);

      // Watchdogs: nothing has finished for too long, or the hard limit.
      if (!settled()) {
        if (elapsed >= HARD_MS) giveUp("hard limit");
        else if (now - lastProgress >= STALL_MS) giveUp("stalled");
      }

      if (settled() && shown >= 1 && elapsed >= minMs) {
        // Last chance: anything still untracked (added late)?
        if (document.readyState === "complete" && sweepImages() === 0) {
          finish();
          return;
        }
      }

      frameId = window.requestAnimationFrame(frame);
    }

    /* ---------- Finish ---------- */

    function scrollToHash() {
      if (!window.location.hash) return;

      let target = null;

      try {
        target = document.getElementById(
          decodeURIComponent(window.location.hash.slice(1)),
        );
      } catch {
        return;
      }

      if (!target) return;

      try {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      } catch {
        target.scrollIntoView();
      }
    }

    function teardown() {
      finished = true;
      window.cancelAnimationFrame(frameId);
      if (observer) observer.disconnect();
    }

    function open() {
      // Later pages get the slim bar instead of the card.
      store.set(SEEN_KEY, "1");

      unlock();

      // Layout is final now (all images decoded), so the #hash target
      // is where it will stay.
      scrollToHash();
      liftEntrance();

      // Lets pages.js move focus to a #hash target now that the page
      // is no longer inert.
      document.dispatchEvent(new Event("ardev:loader-done"));
    }

    function finish() {
      if (finished) return;

      teardown();

      // Reached by the safety limits: show everything as done.
      paint(1);

      if (missing.length) {
        console.warn("[AR.dev] these images could not be loaded:", missing);
      }

      if (full) {
        root.classList.add("is-complete");

        if (live) live.textContent = `The ${page} page is ready`;

        window.setTimeout(() => {
          open();
          root.classList.add("is-leaving");
          window.setTimeout(() => root.remove(), EXIT_MS);
        }, HOLD_MS);
      } else {
        window.setTimeout(() => {
          open();
          bar.classList.add("is-done");
          window.setTimeout(() => bar.remove(), 350);
        }, 160);
      }
    }

    // Restored from the back/forward cache: already loaded.
    window.addEventListener("pageshow", (event) => {
      if (!event.persisted) return;

      teardown();
      unlock();
      if (root) root.remove();
      if (bar) bar.remove();
    });

    paint(0);
    frameId = window.requestAnimationFrame(frame);
  }
})();
