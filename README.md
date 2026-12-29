# AR.dev

The portfolio of **Ayush Rathour**, a first-year B.Tech CSE student and UI designer from Saharanpur, India.

**Live site:** [ayushrathour.site](https://ayushrathour.site)

It is a static site written in plain HTML, CSS and JavaScript, with [anime.js](https://animejs.com) for some of the motion. There is no framework, package manager or build step.

## Contents

- [What's on the site](#whats-on-the-site)
- [Features](#features)
- [Design](#design)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [Editing content](#editing-content)
- [Deploy](#deploy)
- [Using this code yourself](#using-this-code-yourself)
- [Contact](#contact)
- [Licence](#licence)

## What's on the site

| Page                  | What it shows                                                      |
| --------------------- | ------------------------------------------------------------------ |
| `index.html`          | Hero, Selected work, Skills, About and Contact                     |
| `project.html?p=<id>` | A case study: what the project does, the hard part and the outcome |
| `404.html`            | Not-found page with links home and to Contact                      |

### Selected work

| Project          | What it is                                           | Built with                  | Links                                                                                           |
| ---------------- | ---------------------------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------- |
| FinTrack         | Expense tracker that runs in the browser             | HTML, CSS, JavaScript, PWA  | [Live](https://fintrack.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/fintrack) |
| TechBrief        | Tech headlines and short summaries in one place      | HTML, CSS, JavaScript, PWA  | [Live](https://techbrief.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/techbrief) |
| Readscape        | PDF reader that feels like a real book               | HTML, CSS, JavaScript, PWA  | [Live](https://readscape.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/readscape) |
| Plainly          | Fifty short notes on how the web works               | HTML, CSS, JavaScript       | [Live](https://plainly.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/plainly)   |
| NOVIQ            | Store for learners and builders, with a free library | HTML, CSS, JavaScript, JSON | [Live](https://noviq.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/noviq)       |
| DevLog           | Daily journal for development work                   | HTML, CSS, JavaScript, JSON | [Live](https://devlog.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/devlog)     |
| Python Utilities | Command-line programs                                | Python                      | [Code](https://github.com/ayush-rathour/python-projects)                                        |
| C Projects       | Console booking and banking programs                 | C                           | [Code](https://github.com/ayush-rathour/c-projects)                                             |

## Features

**Motion and interaction**

- Hero images open from a tilted stack into a flat row (a column on phones) as you scroll.
- Selected work moves along a curved track, with a caption naming the project in view.
- Headings rise letter by letter, stats count up and skill chips drop into place.
- Buttons lean toward the pointer or finger, and the Contact panel's light follows the mouse.
- A scroll progress bar, and section dots that show how far you are through each section.
- View transitions between pages in browsers that support them.

**Layout**

- Responsive, with a slide-out menu on small screens.
- A header that turns to glass once you scroll.
- An extra edge-refraction effect on the header, only in Chromium browsers on desktop-class devices.

**Accessibility**

- With reduced motion turned on, the scroll and reveal animations don't run and Selected work stays a plain grid.
- Reduced-transparency preferences are respected.
- The mobile menu is a native `<dialog>`, so focus and the Escape key work as expected.
- Focusing a project with the keyboard brings it to the middle of the track.

**Search and sharing**

- Meta description, canonical URL, Open Graph and Twitter cards.
- JSON-LD data for the website and its author.
- `robots.txt`, `sitemap.xml` and a web app manifest.

## Design

A clean, light theme with a touch of liquid glass.

| Token      | Value     | Used for                 |
| ---------- | --------- | ------------------------ |
| `--ink`    | `#0b0e15` | Text and primary buttons |
| `--violet` | `#4b39fb` | Accent, hover and focus  |
| `--teal`   | `#0b7a99` | Secondary accent         |
| `--muted`  | `#667085` | Supporting text          |
| `--tile`   | `#f3f4f9` | Image placeholders       |
| `--band`   | `#f7f8fc` | Soft section background  |
| `--line`   | `#e8eaf2` | Dividers                 |

**Type:** Space Grotesk for headings and the brand, Inter for body text.

**Icon:** "AR." in white on ink, with a violet dot.

## Tech stack

- HTML, CSS and vanilla JavaScript
- [anime.js 4.5.0](https://animejs.com), loaded from jsDelivr
- Google Fonts
- Google Analytics
- Cloudflare Pages for hosting

## Project structure

```text
.
├── index.html              Home page content and SEO tags
├── project.html            Case study template and its styles
├── 404.html                Not-found page
├── style.css               Theme and shared layout
├── work.css                Selected work section
├── script.js               Header, menu, section dots, image fallback
├── work.js                 Curved project track
├── projects.js             Case study content
├── animations.js           Reveals, hero motion and pointer effects
├── analytics.js            Google Analytics
├── favicon.ico             Browser tab icon
├── favicon.svg             Scalable tab icon, adapts to dark mode
├── manifest.webmanifest    Install metadata
├── robots.txt
├── sitemap.xml
├── LICENSE
└── assets/
    ├── hero_img/           Design, Build and Ship images
    ├── project_img/        One preview per project
    ├── certificate_brands/ Certification provider logos
    ├── apple-touch-icon.png
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-maskable-512.png
    ├── og-image.png        Social sharing image
    └── resume_dec2026.pdf
```

## Run locally

You need Python 3, or any other static file server.

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. Analytics is off on `localhost` and `127.0.0.1`. Fonts and anime.js load from the internet.

## Editing content

### Add a project

1. Add a 1920×1080 WebP preview at `assets/project_img/<id>_img.webp`.
2. In `index.html`, add a link inside `<div class="stage">`:

   ```html
   <a
     class="frame"
     href="project.html?p=myapp"
     data-name="My App"
     data-type="HTML, CSS, JavaScript"
   >
     <img src="assets/project_img/myapp_img.webp" alt="My App" loading="lazy" />
   </a>
   ```

3. In `projects.js`, add an entry to `PROJECTS`:

   ```js
   {
     id: "myapp",
     name: "My App",
     role: "Designer and developer",
     date: "January 2027",
     type: "HTML, CSS, JavaScript",
     live: site("myapp"),   // optional
     code: gh + "myapp",    // optional
     intro: "One sentence about it.",
     does: ["First thing", "Second thing", "Third thing"],
     hard: "What was difficult.",
     outcome: "Where it ended up.",
   }
   ```

Keep the same order in both files. The `id` must match the `?p=` value and the image filename.

### Other changes

| To change            | Edit                                                               |
| -------------------- | ------------------------------------------------------------------ |
| Colours              | `:root` in `style.css`                                             |
| About text and stats | `#about` in `index.html`                                           |
| Skills               | `#skills` in `index.html`                                          |
| Contact links        | `#contact` and the drawer in `index.html`                          |
| Resume               | Replace the PDF, then update every link to it in `index.html`      |
| Social image         | `assets/og-image.png`, then raise the `?v=` number in `index.html` |

When you update the home page, also update `lastmod` in `sitemap.xml`.

## Deploy

On [Cloudflare Pages](https://pages.cloudflare.com):

1. Connect the repository.
2. Leave the build command empty.
3. Set the output directory to the root folder.
4. Deploy, then add your custom domain.

## Using this code yourself

The code is open to reuse under the licence below. Before publishing your own version:

- Replace the name, "AR.dev" brand, icons, text, images and resume.
- Change the Google Analytics ID in `analytics.js`.
- Remove the Google site verification tag from `index.html`.
- Update the domain in the meta tags, JSON-LD, `robots.txt`, `sitemap.xml` and `projects.js`.

## Contact

Open to collaboration and open-source projects.

- Email: [ayushrathour.dev@gmail.com](mailto:ayushrathour.dev@gmail.com)
- GitHub: [ayush-rathour](https://github.com/ayush-rathour)
- LinkedIn: [ayushrathourrr](https://www.linkedin.com/in/ayushrathourrr/)
- Instagram: [@ayushrathourrr](https://www.instagram.com/ayushrathourrr)
- All links: [links.ayushrathour.site](https://links.ayushrathour.site)

## Licence

The source code is under the MIT Licence. The name, brand, icons, writing, screenshots and images are **not** covered and may not be reused. Certification logos belong to their owners, and third-party components keep their own licences. See [LICENSE](LICENSE).
