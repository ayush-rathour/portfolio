/*
 * Selected work.
 * Every screen gets a caption under each project. Large screens also get a
 * spotlight: scrolling slides one project at a time, with thumbnails below.
 */
(() => {
  const work = document.getElementById("work");
  const track = work.querySelector(".track"); // tall scroll area
  const pin = work.querySelector(".pin"); // sticks while the track scrolls
  const stage = work.querySelector(".stage");
  const frames = [...stage.children];
  const last = frames.length - 1;

  const desktop = matchMedia(
    "(min-width: 1001px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
  );

  // Page scroll needed to move from one project to the next.
  const unit = () => innerHeight * 0.55;
  let navTop = 0;
  // Scroll position measured in projects: 0 is the first, "last" is the last.
  const progress = () => (navTop - track.getBoundingClientRect().top) / unit();
  const go = (i) =>
    scrollBy({ top: (i - progress()) * unit(), behavior: "smooth" });

  /* ---------- Captions and thumbnails ---------- */

  const shelf = document.createElement("div");
  shelf.className = "shelf";
  frames.forEach((frame, i) => {
    const { name, intro, type } = frame.dataset;
    frame.insertAdjacentHTML(
      "beforeend",
      `<span class="info"><b>${name}</b><small>${intro}</small><em>${type}</em><em>Read about ${name}</em></span>`,
    );

    const src = frame.querySelector("img").getAttribute("src");
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<img src="${src}" alt="">${name}`;
    button.addEventListener("click", () => go(i));
    shelf.append(button);
  });
  pin.append(shelf);

  /* ---------- Sliding: frames glide after the scroll position ---------- */

  let shown = 0; // position currently drawn, in projects
  let active = -1; // project currently highlighted
  let ticking = false;
  let then = 0; // time of the previous animation frame

  const target = () => Math.max(0, Math.min(last, progress()));

  const paint = () => {
    const base = Math.floor(shown);
    const t = shown - base;
    // Gentle ease: a slight hold at the centre without a sudden jump.
    const position = base + t * t * (3 - 2 * t);

    frames.forEach((frame, i) => {
      const near = Math.abs(i - position) < 1;
      frame.style.visibility = near ? "" : "hidden";
      if (near) {
        frame.style.transform = `translate3d(0, ${(i - position) * 105}%, 0)`;
      }
    });

    const next = Math.round(position);
    if (next === active) return;
    active = next;
    frames.forEach((frame, i) => (frame.tabIndex = i === active ? 0 : -1));
    [...shelf.children].forEach((button, i) =>
      button.setAttribute("aria-current", i === active),
    );
  };

  const tick = (now) => {
    const goal = target();
    // Time-based, so the speed matches on 60 Hz and 120 Hz screens.
    shown += (goal - shown) * (1 - Math.exp(-(now - then) / 90));
    then = now;
    if (Math.abs(goal - shown) < 0.001) shown = goal;
    paint();
    ticking = shown !== goal;
    if (ticking) requestAnimationFrame(tick);
  };

  const render = () => {
    if (!desktop.matches || ticking) return;
    ticking = true;
    then = performance.now();
    requestAnimationFrame(tick);
  };

  /* ---------- Magnet: when scrolling pauses, settle on a project ---------- */

  let timer;
  let previous = scrollY;
  let direction = 1;
  let held = false; // a finger or the scrollbar is still down

  const snap = () => {
    const p = progress();
    // Outside the first and last project the page scrolls freely.
    if (!desktop.matches || held || p <= 0 || p >= last) return;
    // Continue in the scroll direction.
    const i = direction > 0 ? Math.ceil(p - 0.12) : Math.floor(p + 0.12);
    if (Math.abs(i - p) * unit() > 2) go(i);
  };

  const queueSnap = () => {
    clearTimeout(timer);
    timer = setTimeout(snap, 160);
  };

  addEventListener(
    "scroll",
    () => {
      if (scrollY !== previous) direction = Math.sign(scrollY - previous);
      previous = scrollY;
      render();
      queueSnap();
    },
    { passive: true },
  );
  addEventListener("pointerdown", () => (held = true));
  ["pointerup", "pointercancel"].forEach((event) =>
    addEventListener(event, () => {
      held = false;
      queueSnap();
    }),
  );

  /* ---------- Switch between grid and spotlight ---------- */

  const setup = () => {
    const spotlight = desktop.matches;
    work.classList.toggle("spot", spotlight);
    // Measured after the class change, which alters the pin's size.
    track.style.height = spotlight
      ? `${pin.offsetHeight + last * unit()}px`
      : "";
    navTop = parseFloat(getComputedStyle(pin).top) || 0;

    if (!spotlight) {
      frames.forEach((frame) => {
        frame.style.transform = frame.style.visibility = "";
        frame.removeAttribute("tabindex");
      });
      return;
    }

    // Load and decode every screenshot before it has to slide in.
    stage.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
      img.decode().catch(() => {});
    });
    shown = target();
    active = -1;
    paint();
  };

  addEventListener("resize", setup);
  setup();
})();
