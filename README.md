# AR.dev

Portfolio of **Ayush Rathour**, a CSE student from Saharanpur, India. Live at [ayushrathour.site](https://ayushrathour.site).

A single-page static site in HTML, CSS and JavaScript, with [anime.js](https://animejs.com) for motion. No build step.

## Sections
Hero, Selected work (6 projects), Skills, Certifications and Contact.

## Files
| Path | Purpose |
| --- | --- |
| `index.html` | Page content and SEO tags |
| `style.css` | Theme and layout |
| `script.js` | Navigation, menu, missing-image fallback |
| `animations.js` | Motion, turned off for reduced-motion users |
| `analytics.js` | Google Analytics |
| `404.html` | Not-found page |
| `robots.txt`, `sitemap.xml`, `manifest.webmanifest` | Search and install metadata |
| `assets/` | Images and icons |

## Run locally
```bash
python3 -m http.server 8000
```
Open http://localhost:8000. Analytics is off on localhost.

## Deploy
On Cloudflare Pages, leave the build command empty and publish the root folder.

## Editing
Each project is one `<article class="card">` in `index.html`. Use 1920×1080 WebP images.

## Licence
Code is MIT. Personal content and images are not. See [LICENSE](LICENSE).