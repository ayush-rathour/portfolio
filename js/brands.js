/**
 * AR.dev - brands.js
 * Builds the endless brands marquee from ONE list of logos.
 *
 * In index.html you only add each logo once, inside the first
 * <ul class="brands-list">. This script repeats the logos until they
 * fill the screen, then adds a hidden second copy so the CSS animation
 * (which slides the track by exactly half its width) loops seamlessly.
 * Without JavaScript the single list is still shown as a plain row.
 */
(() => {
  "use strict";

  const track = document.querySelector(".brands-track");
  const list = track && track.querySelector(".brands-list");
  if (!track || !list) return;

  const originals = Array.from(list.children).map((li) => li.cloneNode(true));
  if (!originals.length) return;

  const build = () => {
    // Reset to a single clean list
    Array.from(track.querySelectorAll(".brands-list")).forEach((ul, i) => {
      if (i > 0) ul.remove();
    });
    list.replaceChildren(...originals.map((li) => li.cloneNode(true)));

    // Repeat logos until one list is wider than the visible area
    const viewport = track.parentElement.clientWidth || window.innerWidth;
    let guard = 0;
    while (list.scrollWidth < viewport && guard++ < 10) {
      originals.forEach((li) => list.appendChild(li.cloneNode(true)));
    }

    // Hidden twin, for the seamless loop
    const twin = list.cloneNode(true);
    twin.setAttribute("aria-hidden", "true");
    track.appendChild(twin);
  };

  build();

  let timer;
  let lastWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(build, 200);
  });
})();
