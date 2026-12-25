// Show the expected file path wherever an image hasn't been added yet.
document.querySelectorAll(".shot img").forEach((img) => {
  const markMissing = () => {
    img.closest(".shot").dataset.src = img.getAttribute("src");
    img.closest(".shot").classList.add("missing");
  };
  if (img.complete && !img.naturalWidth) markMissing();
  else img.addEventListener("error", markMissing);
});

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

const setActiveDot = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  // A section starts when its top passes 40% of the screen.
  const starts = stops.map(({ section }, i) =>
    i
      ? Math.min(
          max,
          section.getBoundingClientRect().top + scrollY - innerHeight * 0.4,
        )
      : 0,
  );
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
  stops.forEach(({ link }, i) => {
    link.style.setProperty("--p", i === active ? progress : 0);
    if (i === active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  // Mark the same section in the nav bar and the sidebar.
  menuLinks.forEach((link) => {
    if (link.hash === `#${stops[active].section.id}`)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
};
addEventListener("scroll", setActiveDot, { passive: true });
addEventListener("resize", setActiveDot);
setActiveDot();