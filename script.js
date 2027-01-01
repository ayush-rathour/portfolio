/* Page behaviour that works without anime.js and with reduced motion. */

/* ---------- Missing images ---------- */

// Show the expected file path wherever an image hasn't been added yet.
document.querySelectorAll(".shot img").forEach((img) => {
  const markMissing = () => {
    const shot = img.closest(".shot");
    shot.dataset.src = img.getAttribute("src");
    shot.classList.add("missing");
  };
  if (img.complete && !img.naturalWidth) markMissing();
  else img.addEventListener("error", markMissing);
});

/* ---------- Header ---------- */

// Tell the CSS how tall the floating nav is (it can wrap on small screens).
const nav = document.querySelector(".nav");
const setNavHeight = () =>
  document.documentElement.style.setProperty(
    "--nav-h",
    `${nav.offsetHeight + 24}px`,
  );
new ResizeObserver(setNavHeight).observe(nav);

// Glass header only after the page has scrolled.
const setStuck = () => nav.classList.toggle("stuck", scrollY > 8);
addEventListener("scroll", setStuck, { passive: true });
setStuck();

/* ---------- Mobile menu ---------- */

// Mobile sidebar. A modal <dialog> handles focus and the Escape key for us.
const drawer = document.querySelector(".drawer");
nav.classList.add("has-menu");
nav
  .querySelector(".menu-btn")
  .addEventListener("click", () => drawer.showModal());
drawer.addEventListener("click", (e) => {
  // Close on the backdrop, the close button, or any link.
  if (e.target === drawer || e.target.closest("a, .close")) drawer.close();
});
// Don't leave it open if the screen is rotated or widened.
matchMedia("(min-width: 701px)").addEventListener("change", (e) => {
  if (e.matches) drawer.close();
});

/* ---------- Section dots and current-section highlight ---------- */

// Desktop dot scrollbar: one dot per section, the current one stretches.
const dots = document.body.appendChild(document.createElement("nav"));
dots.className = "dots";
dots.setAttribute("aria-label", "Page sections");

const stops = [
  ["", "Home", document.querySelector(".hero")],
  ["work", "Work"],
  ["skills", "Skills"],
  ["about", "About"],
  ["contact", "Contact"],
].map(([id, label, section = document.getElementById(id)]) => {
  const link = dots.appendChild(document.createElement("a"));
  link.href = `#${id}`;
  link.innerHTML = `<span>${label}</span>`;
  return { section, link };
});

const menuLinks = document.querySelectorAll(".nav nav a, .drawer nav a");

// Section positions are measured only when the layout changes.
let max = 0,
  starts = [];
const measure = () => {
  max = document.documentElement.scrollHeight - innerHeight;
  // A section starts when its top passes 40% of the screen.
  starts = stops.map(({ section }, i) =>
    i
      ? Math.min(
          max,
          section.getBoundingClientRect().top + scrollY - innerHeight * 0.4,
        )
      : 0,
  );
  setActiveDot();
};

let current = -1;
const setCurrent = (link, on, value) => {
  if (on) link.setAttribute("aria-current", value);
  else link.removeAttribute("aria-current");
};
const setActiveDot = () => {
  let active = 0;
  starts.forEach((start, i) => {
    if (scrollY >= start) active = i;
  });
  // A short last section may never reach that line, so check for the page end.
  const atEnd = scrollY >= max - 2;
  if (atEnd) active = stops.length - 1;

  // How far through the current section, shown as the fill of its capsule.
  const end = starts[active + 1] ?? max;
  const progress = atEnd
    ? 1
    : Math.min(
        1,
        (scrollY - starts[active]) / Math.max(1, end - starts[active]),
      );
  stops[active].link.style.setProperty("--p", progress);
  if (active === current) return; // the rest only changes between sections
  current = active;
  stops.forEach(({ link }, i) => {
    setCurrent(link, i === active, "true");
  });
  // Mark the same section in the nav bar and the sidebar.
  menuLinks.forEach((link) => {
    const here = link.hash === `#${stops[active].section.id}`;
    setCurrent(link, here, "location");
  });
};
addEventListener("scroll", setActiveDot, { passive: true });
addEventListener("resize", measure);
new ResizeObserver(measure).observe(document.body);

/* ---------- Liquid glass ---------- */

// Liquid glass: bend what's behind the edges of the header (Chromium only).
if (
  navigator.userAgentData &&
  matchMedia("(pointer: fine)").matches &&
  navigator.hardwareConcurrency >= 8
) {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true" color-interpolation-filters="sRGB">
      <filter id="lens" filterUnits="userSpaceOnUse" x="0" y="0">
        <feImage x="0" y="0" result="map"/>
        <feDisplacementMap in="SourceGraphic" in2="map" scale="36" xChannelSelector="R" yChannelSelector="G"/>
      </filter></svg>`,
  );
  const filter = document.getElementById("lens");
  const image = filter.querySelector("feImage");
  const drawLens = () => {
    const w = nav.offsetWidth,
      h = nav.offsetHeight,
      r = Math.min(32, h / 2, w / 2), // corner radius
      bezel = 18; // width of the bending edge
    if (!w || !h) return;
    // Displacement map: red and green encode how far each pixel bends.
    const canvas = Object.assign(document.createElement("canvas"), {
      width: w,
      height: h,
    });
    const ctx = canvas.getContext("2d");
    const data = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const px = x + 0.5 - w / 2,
          py = y + 0.5 - h / 2,
          qx = Math.abs(px) - (w / 2 - r),
          qy = Math.abs(py) - (h / 2 - r),
          ax = Math.max(qx, 0),
          ay = Math.max(qy, 0),
          len = Math.hypot(ax, ay),
          depth = r - len - Math.min(Math.max(qx, qy), 0);
        let nx = 0,
          ny = 0;
        if (len) {
          nx = (Math.sign(px) * ax) / len;
          ny = (Math.sign(py) * ay) / len;
        } else if (qx > qy) nx = Math.sign(px);
        else ny = Math.sign(py);
        const s = Math.max(0, Math.min(1, 1 - depth / bezel)) ** 2;
        data.data.set(
          [128 - nx * s * 127, 128 - ny * s * 127, 128, 255],
          (y * w + x) * 4,
        );
      }
    ctx.putImageData(data, 0, 0);
    for (const el of [filter, image]) {
      el.setAttribute("width", w);
      el.setAttribute("height", h);
    }
    image.setAttribute("href", canvas.toDataURL());
    nav.classList.add("refract");
  };
  new ResizeObserver(drawLens).observe(nav);
}

/* ---------- Footer ---------- */

// Current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
