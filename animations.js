(() => {
  // No motion for people who ask for less; the page stays fully visible.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const $$ = (s) => [...document.querySelectorAll(s)];
  const fine = matchMedia("(pointer: fine)").matches;

  skills();
  if (window.anime) intro(window.anime);
  expand();
  if (fine) tilt();

  const bar = document.body.appendChild(document.createElement("div"));
  bar.className = "progress";
  // Measure the page only when its size changes, not on every scroll.
  let max = 0;
  const measure = () =>
    (max = document.documentElement.scrollHeight - innerHeight);
  new ResizeObserver(measure).observe(document.body);
  addEventListener("resize", measure);
  addEventListener(
    "scroll",
    () => (bar.style.transform = `scaleX(${max ? scrollY / max : 0})`),
    { passive: true },
  );

  function intro({ animate, stagger, utils }) {
    // Split the headline into letters, keeping words and the line break intact.
    const h1 = document.querySelector("h1");
    h1.setAttribute(
      "aria-label",
      h1.textContent.replace("feelseffortless", "feels effortless"),
    );
    h1.innerHTML = h1.innerHTML
      .split("<br>")
      .map((line) =>
        line
          .trim()
          .split(" ")
          .map(
            (word) =>
              `<span class="word" aria-hidden="true">${[...word].map((c) => `<span class="char">${c}</span>`).join("")}</span>`,
          )
          .join(" "),
      )
      .join("<br>");

    animate(".nav > *", {
      opacity: [0, 1],
      y: [-16, 0],
      delay: stagger(100),
      duration: 600,
    });
    animate(".hero > p", { opacity: [0, 1], y: [16, 0], duration: 700 });
    animate(".char", {
      opacity: [0, 1],
      y: [70, 0],
      rotate: [12, 0],
      delay: stagger(28, { start: 150 }),
      duration: 900,
      ease: "outExpo",
    });
    animate(".hero .btn", {
      opacity: [0, 1],
      scale: [0.6, 1],
      delay: 900,
      duration: 800,
      ease: "outBack(2)",
    });

    animate(".fan .shot", {
      opacity: [0, 1],
      delay: stagger(120, { start: 700 }),
      duration: 900,
    });

    // Play each group once, when it scrolls into view.
    const reveal = (trigger, targets, from, extra = {}) =>
      $$(trigger).forEach((section) => {
        const items = targets
          ? [...section.querySelectorAll(targets)]
          : [section];
        utils.set(items, { opacity: 0 });
        new IntersectionObserver(
          ([entry], io) => {
            if (!entry.isIntersecting) return;
            io.disconnect();
            animate(items, {
              opacity: [0, 1],
              ...from,
              delay: stagger(90),
              duration: 900,
              ease: "outExpo",
              ...extra,
            });
          },
          { threshold: 0.15 },
        ).observe(section);
      });

    // Run a callback once, when an element scrolls into view.
    const once = (el, play, threshold = 0.2) =>
      new IntersectionObserver(
        ([entry], io) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          play();
        },
        { threshold },
      ).observe(el);

    // Split a heading into letters that rise out of a mask, word by word.
    const split = (el) => {
      const text = el.textContent.trim();
      el.setAttribute("aria-label", text);
      el.classList.add("mask");
      el.innerHTML = text
        .split(/\s+/)
        .map(
          (word) =>
            `<span class="word" aria-hidden="true">${[...word].map((c) => `<span class="char">${c}</span>`).join("")}</span>`,
        )
        .join(" ");
      const chars = [...el.querySelectorAll(".char")];
      utils.set(chars, { opacity: 0 });
      return chars;
    };
    const rise = (chars, delay = 0) =>
      animate(chars, {
        opacity: [0, 1],
        y: ["110%", "0%"],
        rotate: [14, 0],
        delay: stagger(30, { start: delay }),
        duration: 900,
        ease: "outExpo",
      });

    // Work: heading letters, then each card swings up while its image wipes open.
    const workTitle = document.querySelector(".work h2");
    const workChars = split(workTitle);
    once(workTitle, () => rise(workChars));

    $$(".card").forEach((card) => {
      const row = [...card.parentElement.children];
      const side =
        row.length > 1 ? row.indexOf(card) - (row.length - 1) / 2 : 0;
      const delay = row.indexOf(card) * 160;
      const shot = card.querySelector(".shot"),
        img = shot.querySelector("img"),
        copy = card.querySelectorAll("h3, p");
      utils.set([card, ...copy], { opacity: 0 });
      once(card, () => {
        animate(card, {
          opacity: [0, 1],
          x: [side * 90, 0],
          y: [110, 0],
          rotate: [side * 8, 0],
          scale: [0.86, 1],
          delay,
          duration: 1300,
          ease: "outElastic(1, .8)",
        });
        animate(shot, {
          clipPath: [
            "inset(100% 0% 0% 0% round 20px)",
            "inset(0% 0% 0% 0% round 20px)",
          ],
          delay: delay + 100,
          duration: 1100,
          ease: "outExpo",
          onComplete: () => shot.style.removeProperty("clip-path"),
        });
        // The CSS hover transition would fight the animation, so pause it.
        img.style.transition = "none";
        animate(img, {
          scale: [1.5, 1],
          delay: delay + 100,
          duration: 1500,
          ease: "outExpo",
          onComplete: () => {
            img.style.removeProperty("transform");
            img.style.removeProperty("transition");
          },
        });
        animate(copy, {
          opacity: [0, 1],
          x: [-36, 0],
          delay: stagger(110, { start: delay + 350 }),
          duration: 800,
          ease: "outBack(1.8)",
        });
      });
    });

    reveal(".about-grid", ".about-copy, .stats li, .certs", { y: [24, 0] });

    // The other headings rise letter by letter, like the hero.
    $$(".about h2, .contact h2").forEach((title) => {
      const chars = split(title);
      once(title, () => rise(chars));
    });

    // Stats count up once.
    $$(".stats strong").forEach((el) => {
      const [, digits, suffix] = el.textContent.match(/^(\d+)(.*)$/) || [];
      const end = Number(digits);
      if (!(end > 1)) return;
      const count = { n: end > 1000 ? end - 22 : 0 };
      el.textContent = count.n + suffix;
      once(el, () =>
        animate(count, {
          n: end,
          duration: 1400,
          ease: "outExpo",
          onUpdate: () => (el.textContent = Math.round(count.n) + suffix),
        }),
      );
    });

    // Contact: the glass rises gently, then its contents fade in one by one.
    const panel = document.querySelector(".panel"),
      items = [...panel.querySelectorAll("p, .btn, li")];
    utils.set([panel, ...items], { opacity: 0 });
    once(panel, () => {
      animate(panel, {
        opacity: [0, 1],
        y: [32, 0],
        duration: 800,
        ease: "outCubic",
      });
      animate(items, {
        opacity: [0, 1],
        y: [14, 0],
        delay: stagger(70, { start: 200 }),
        duration: 600,
        ease: "outCubic",
      });
    });

    // The panel's light follows the pointer.
    if (fine) {
      panel.addEventListener("pointermove", (e) => {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty(
          "--mx",
          `${((e.clientX - r.left) / r.width) * 100}%`,
        );
        panel.style.setProperty(
          "--my",
          `${((e.clientY - r.top) / r.height) * 100}%`,
        );
      });
      panel.addEventListener("pointerleave", () => {
        panel.style.removeProperty("--mx");
        panel.style.removeProperty("--my");
      });
    }

    // Buttons lean toward the mouse or finger and spring back.
    $$(".btn").forEach((btn) => {
      // Vertical swipes still scroll the page; sideways drags pull the button.
      btn.style.touchAction = "pan-y pinch-zoom";
      const pull = (e) => {
        const r = btn.getBoundingClientRect();
        // A finger can drag far outside the button, so limit how far it follows.
        const max = e.pointerType === "mouse" ? Infinity : 16;
        const clamp = (v) => Math.max(-max, Math.min(max, v));
        animate(btn, {
          x: clamp((e.clientX - r.left - r.width / 2) * 0.25),
          y: clamp((e.clientY - r.top - r.height / 2) * 0.35),
          duration: 200,
        });
      };
      const release = () =>
        animate(btn, {
          x: 0,
          y: 0,
          duration: 700,
          ease: "outElastic(1, .5)",
        });
      btn.addEventListener("pointerdown", pull);
      btn.addEventListener("pointermove", pull);
      ["pointerup", "pointerleave", "pointercancel"].forEach((type) =>
        btn.addEventListener(type, release),
      );
    });
  }

  // Skills: the sentence is already there; each skill drops into place.
  function skills() {
    const copy = document.querySelector(".skills p");
    const chips = [...copy.querySelectorAll(".chip")];
    chips.forEach((chip, i) => {
      chip.style.setProperty("--d", `${i * 0.2}s`);
    });
    copy.classList.add("armed");

    // Play when the sentence is on screen; reset once it has fully left.
    new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) copy.classList.add("play");
        else if (!entry.isIntersecting) copy.classList.remove("play");
      },
      { threshold: [0, 0.6] },
    ).observe(copy);
  }

  function tilt() {
    $$(".card .shot").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty(
          "--ry",
          `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`,
        );
        el.style.setProperty(
          "--rx",
          `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`,
        );
      });
      el.addEventListener("pointerleave", () => {
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
      });
    });
  }

  // Scrolling opens the hero images from a tilted stack into a flat row (a column on phones).
  function expand() {
    const track = document.querySelector(".fan-track"),
      fan = track.querySelector(".fan");
    const cards = [".left", ".mid", ".right"].map((s) => fan.querySelector(s));
    const mix = (a, b, t) => a + (b - a) * t;
    fan.classList.add("scrolly");
    const draw = () => {
      const W = fan.clientWidth,
        H = fan.clientHeight,
        phone = W < 700,
        gap = phone ? 12 : 24;
      const width = phone ? W - 32 : (W - gap * 4) / 3;
      const endH = Math.min(
        width * (phone ? 0.6 : 0.8),
        phone ? (H - gap * 4) / 3 : H * 0.75,
      );
      const startH = Math.min(width * 0.59, endH);
      const start = innerHeight * 0.6,
        box = track.getBoundingClientRect();
      const raw = Math.min(
        1,
        Math.max(0, (start - box.top) / (start + box.height - innerHeight)),
      );
      const t = Math.min(1, raw / 0.85),
        p = t * t * (3 - 2 * t); // eased, then holds briefly
      const scale = mix(phone ? 0.7 : 0.8, 1, p),
        height = mix(startH, endH, p);
      cards.forEach((card, i) => {
        const side = i - 1;
        const x = mix(
          side * W * (phone ? 0.16 : 0.24),
          phone ? 0 : side * (width + gap),
          p,
        );
        // Start just under the button, end centred in the screen.
        const top = mix(
          30 + Math.abs(side) * 20,
          (H - height) / 2 + (phone ? side * (height + gap) : 0),
          p,
        );
        // Writing a size forces layout, so only do it when the size changes.
        const w = `${Math.round(width)}px`,
          h = `${Math.round(height)}px`;
        if (card.style.width !== w) card.style.width = w;
        if (card.style.height !== h) card.style.height = h;
        card.style.transform = `translate(calc(-50% + ${x}px), ${top}px) scale(${scale}) rotate(${side * 7 * (1 - p)}deg)`;
      });
    };
    // At most one update per frame, and none while the images are off screen.
    let queued = false,
      visible = true;
    const schedule = () => {
      if (queued || !visible) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        draw();
      });
    };
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      draw(); // settle in the right place, even after a fast jump
    }).observe(track);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", draw);
    draw();
  }
})();
