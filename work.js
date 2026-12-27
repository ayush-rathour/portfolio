(() => {
  // Without motion, the plain grid stays.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const work = document.getElementById("work");
  const stage = work.querySelector(".stage");
  const frames = [...stage.children];
  const [name, type, count] = work.querySelectorAll(".caption > *");
  const last = frames.length - 1;
  const pad = (n) => String(n).padStart(2, "0");
  let pos = 0,
    hovered = -1,
    step = 0,
    radius = 0;
  work.classList.add("curve");

  const label = () => {
    const i = hovered < 0 ? Math.round(pos) : hovered;
    name.textContent = frames[i].dataset.name;
    type.textContent = frames[i].dataset.type;
    count.textContent = `${pad(i + 1)} / ${pad(frames.length)}`;
  };
  const track = work.querySelector(".track");
  let vh = innerHeight,
    width = 0,
    running = false;
  // Pixels of page scroll for one project.
  const unit = () => vh * 0.45;
  const target = () =>
    Math.max(0, Math.min(last, -track.getBoundingClientRect().top / unit()));
  const render = () => {
    frames.forEach((frame, i) => {
      const d = i - pos,
        a = d * step;
      frame.style.visibility = Math.abs(d) > 3 ? "hidden" : "";
      // Inside of a cylinder: frames come forward and turn inward at the sides.
      frame.style.transform = `translate3d(${radius * Math.sin(a)}px, 0, ${radius * (1 - Math.cos(a))}px) rotateY(${-a}rad)`;
    });
    label();
  };
  // Glide toward the scroll position instead of jumping with each wheel step.
  const glide = () => {
    const t = target();
    pos += (t - pos) * 0.14;
    running = Math.abs(t - pos) > 0.001;
    if (!running) pos = t;
    render();
    if (running) requestAnimationFrame(glide);
  };
  const draw = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(glide);
  };
  const size = () => {
    const phone = innerWidth < 700;
    // Phone toolbars change the height while scrolling; ignore that to avoid jumps.
    if (phone && innerWidth === width) return;
    width = innerWidth;
    vh = innerHeight;
    const w = phone ? width * 0.76 : Math.min(600, width * 0.42, vh * 0.85);
    radius = phone ? 1400 : 2000;
    step = (w + (phone ? 12 : 20)) / radius;
    stage.style.setProperty("--w", `${w}px`);
    stage.style.height = `${Math.min(vh * 0.55, w * 0.95)}px`;
    track.style.height = `${vh + last * unit()}px`;
    pos = target();
    render();
  };
  frames.forEach((frame, i) => {
    frame.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        hovered = i;
        label();
      }
    });
    frame.addEventListener("pointerleave", () => {
      hovered = -1;
      label();
    });
    // Keyboard users: bring the focused frame to the middle.
    frame.addEventListener("focus", () => {
      if (!frame.matches(":focus-visible")) return;
      const top = track.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + i * unit() });
    });
  });
  addEventListener("scroll", () => requestAnimationFrame(draw), {
    passive: true,
  });
  addEventListener("resize", size);
  size();
})();
