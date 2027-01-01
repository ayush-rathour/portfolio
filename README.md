<div align="center">

<img src="assets/icon-192.png" alt="AR.dev logo" width="88" />

# AR.dev

**The portfolio of Ayush Rathour**<br />
First-year B.Tech CSE student and UI designer from Saharanpur, India

[![Live site](https://img.shields.io/badge/Live-ayushrathour.site-4b39fb?style=for-the-badge)](https://ayushrathour.site)

![HTML](https://img.shields.io/badge/HTML-0b0e15?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-0b0e15?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-0b0e15?style=flat-square&logo=javascript&logoColor=white)
![No build step](https://img.shields.io/badge/Build_step-none-0b7a99?style=flat-square)

<img src="assets/og-image.png" alt="Preview of the AR.dev portfolio" width="800" />

[Projects](#-selected-work) · [Features](#-features) · [Run locally](#-run-locally) · [Editing](#-editing-content) · [Contact](#-contact)

</div>

---

## 🧭 Overview

A static site in plain HTML, CSS and JavaScript, with [anime.js](https://animejs.com) for some of the motion. No framework or package manager.

| Page | What it shows |
| --- | --- |
| `index.html` | Hero, Selected work, Skills, About and Contact |
| `about.html` | The longer story, timeline and certifications |
| `project.html?p=<id>` | A case study: what it does, the hard part and the outcome |
| `404.html` | Not-found page |

## 🚀 Selected work

| Project | What it is | Built with | Links |
| --- | --- | --- | --- |
| **FinTrack** | Expense tracker in the browser | HTML, CSS, JS, PWA | [Live](https://fintrack.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/fintrack) |
| **TechBrief** | Tech headlines and summaries | HTML, CSS, JS, PWA | [Live](https://techbrief.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/techbrief) |
| **Readscape** | PDFs and Wikipedia as books | HTML, CSS, JS, PWA | [Live](https://readscape.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/readscape) |
| **Plainly** | Fifty notes on how the web works | HTML, CSS, JS | [Live](https://plainly.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/plainly) |
| **DevLog** | Daily development journal | HTML, CSS, JS, JSON | [Live](https://devlog.ayushrathour.site/) · [Code](https://github.com/ayush-rathour/devlog) |
| **Python Utilities** | Command-line programs | Python | [Code](https://github.com/ayush-rathour/python-projects) |
| **C Projects** | Console booking and banking | C | [Code](https://github.com/ayush-rathour/c-projects) |

## ✨ Features

**Motion**
- Hero images open from a tilted stack into a flat row (a column on phones).
- On desktop, Selected work is a pinned spotlight with thumbnails and a magnetic pull between projects.
- Rising headings, counting stats, dropping skill chips and magnetic buttons.
- Scroll progress bar, section dots and view transitions in supporting browsers.

**Layout and accessibility**
- Responsive, with a glass header and a native `<dialog>` menu on small screens.
- With reduced motion on, scroll and reveal animations don't run and Selected work is a plain grid.
- Reduced-transparency preferences are respected.

**Search and sharing**
- Meta description, canonical URL, Open Graph, Twitter cards and JSON-LD.
- `robots.txt`, `sitemap.xml` and a web app manifest.

## 🎨 Design

| Token | Value | Used for |
| --- | --- | --- |
| `--ink` | `#0b0e15` | Text and primary buttons |
| `--violet` | `#4b39fb` | Accent, hover and focus |
| `--teal` | `#0b7a99` | Secondary accent |
| `--muted` | `#667085` | Supporting text |
| `--tile` | `#f3f4f9` | Image placeholders |
| `--band` | `#f7f8fc` | Soft section background |
| `--line` | `#e8eaf2` | Dividers |

**Type:** Space Grotesk for headings, Inter for body text.

## 🛠 Tech stack

HTML, CSS, vanilla JavaScript, [anime.js 4.5.0](https://animejs.com) (jsDelivr), Google Fonts, Google Analytics and Cloudflare Pages.

<details>
<summary><b>📁 Project structure</b></summary>

```text
.
├── index.html              Home page and SEO tags
├── about.html              About page
├── project.html            Case study template
├── 404.html                Not-found page
├── style.css               Theme and shared layout
├── work.css / work.js      Selected work spotlight
├── script.js               Header, menu, section dots, footer year
├── projects.js             Case study content
├── animations.js           Reveals, hero motion, pointer effects
├── analytics.js            Google Analytics
├── favicon.ico / .svg      Tab icons
├── manifest.webmanifest    Install metadata
├── robots.txt
├── sitemap.xml
├── LICENSE
└── assets/                 Images, icons and resume
```

</details>

## 💻 Run locally

Use Python 3 or any static file server:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. Analytics is off on `localhost`. Fonts and anime.js need an internet connection.

## ✏️ Editing content

<details>
<summary><b>Add a project</b></summary>

1. Add a 1920×1080 WebP preview at `assets/project_img/<id>_img.webp`.
2. In `index.html`, add a link inside `<div class="stage">`:

   ```html
   <a class="frame" href="project.html?p=myapp" data-name="My App" data-type="HTML, CSS, JavaScript">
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
     live: site("myapp"), // optional
     code: gh + "myapp",  // optional
     intro: "One sentence about it.",
     does: ["First thing", "Second thing", "Third thing"],
     hard: "What was difficult.",
     outcome: "Where it ended up.",
   }
   ```

4. In `work.js`, add its one-line summary to `intros`, and update the project count in the note below it.
5. In `work.css`, change `repeat(7, 1fr)` in `.spot .shelf` to the new total.

Keep the same order in all files. The `id` must match the `?p=` value and the image filename.

</details>

<details>
<summary><b>Other changes</b></summary>

| To change | Edit |
| --- | --- |
| Colours | `:root` in `style.css` |
| About text | `#about` in `index.html`, and `about.html` |
| Skills | `#skills` in `index.html` |
| Contact links | `#contact` and the drawer in `index.html` |
| Resume | Replace the PDF, then update its links in `index.html` and `about.html` |
| Social image | `assets/og-image.png`, then raise the `?v=` number in `index.html` |

After updating a page, also update its `lastmod` in `sitemap.xml`.

</details>

## ☁️ Deploy

On [Cloudflare Pages](https://pages.cloudflare.com): connect the repository, leave the build command empty, set the output directory to the root folder, deploy and add your domain.

## ♻️ Using this code

Before publishing your own version, replace the name, brand, icons, text, images and resume. Change the Analytics ID in `analytics.js`, remove the Google site verification tag from `index.html`, and update the domain in the meta tags, JSON-LD, `robots.txt`, `sitemap.xml` and `projects.js`.

## 📬 Contact

Open to collaboration and open-source projects.

[Email](mailto:ayushrathour.dev@gmail.com) · [GitHub](https://github.com/ayush-rathour) · [LinkedIn](https://www.linkedin.com/in/ayushrathourrr/) · [Instagram](https://www.instagram.com/ayushrathourrr) · [All links](https://links.ayushrathour.site)

## 📄 Licence

The source code is under the [MIT Licence](LICENSE). The name, brand, icons, writing, screenshots and images are **not** covered and may not be reused. Certification logos belong to their owners, and third-party components keep their own licences.