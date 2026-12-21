/**
 * AR.dev — case-studies.js
 * Case-study overlay for the Projects page.
 *
 * All the writing lives in the CASES array below. To edit a case study,
 * change the text there. Nothing else needs to be touched.
 *
 * How it connects:
 *   - Any element with data-case="<id>" opens that case study.
 *   - The overlay is the <dialog id="case"> in projects.html.
 *   - Each case study is deep-linkable: projects.html#case-fintrack
 *   - Headings use "first part|second part": the second part is shown
 *     in the muted tone, like the headings across the rest of the site.
 */

(() => {
  "use strict";

  /* =========================
     CONTENT
  ========================= */

  const CASES = [
    /* ---------- 01 · FinTrack ---------- */
    {
      id: "fintrack",
      type: "Web app",
      title: "FinTrack",
      tagline: "Privacy-first expense tracker",
      status: "Live · PWA",
      lead: "An expense tracker that lives entirely in your browser. Log your spending, search it instantly, make sense of it with charts and insights, and keep every byte on your own device. Your snack budget stays between you and your phone.",
      meta: [
        ["Role", "Designer & developer"],
        ["Timeline", "Oct 2024"],
        ["Version", "v18+"],
        ["Platforms", "Web, PWA, Android APK"],
      ],
      image: {
        src: "../assets/Project_Images/fintrack_img.webp",
        alt: "FinTrack dashboard preview",
      },
      links: [
        {
          label: "Open live app",
          href: "https://fintrack.ayushrathour.site/",
        },
        {
          label: "Source on GitHub",
          href: "https://github.com/ayush-rathour/fintrack",
        },
        {
          label: "Download APK",
          href: "../assets/files/fintrack_latest.apk",
          download: true,
        },
      ],
      why: {
        title: "Money apps want everything.|FinTrack wants nothing.",
        body: [
          "Most expense apps work the same way: make an account, sync to a cloud, tolerate the ads and upsells. That's a lot of trust to hand over just to log a coffee.",
          "FinTrack started from a simpler idea: tracking spending should be quick, clear and private. No sign-up, no backend, no analytics, and your data never leaves your device unless you export it. I couldn't leak your data even if I wanted to, which is the point.",
        ],
        points: [
          "Log an expense in seconds",
          "Search, sort and filter a long history instantly",
          "Charts and insights that explain where the money goes",
          "Works offline and installs like a real app",
        ],
      },
      how: {
        title: "From a quick entry|to a clear picture.",
        intro:
          "FinTrack is a four-tab app (Home, Insights, Charts and Settings). Everything follows one loop: record something, find it, understand it and stay in control of your data.",
        steps: [
          {
            title: "Log it",
            text: "Add an expense with a description, amount, date and one of eight categories. Edit it in place, or delete it and undo within five seconds.",
          },
          {
            title: "Find it",
            text: "Instant search across description, amount, date and category, plus sorting by date or amount and a category filter.",
          },
          {
            title: "See it",
            text: "Chart.js draws a daily spending trend, a category breakdown and an eight-week comparison, for periods from 7 days to all time.",
          },
          {
            title: "Understand it",
            text: "Six insight cards are generated from your own data, from your top category and weekly trend to recurring expenses it detects automatically.",
          },
          {
            title: "Protect it",
            text: "A 4-digit PIN, salted and hashed with SHA-256, locks the app for 30 seconds after three wrong tries and re-locks itself when idle.",
          },
          {
            title: "Take it with you",
            text: "Export PDF reports and JSON, import CSV or JSON, and share a monthly summary. Install it as a PWA or Android APK, and it keeps working offline.",
          },
        ],
      },
      built: {
        title: "Built by hand,|without a framework.",
        body: [
          "I launched FinTrack in October 2024, five months after moving from a phone to a laptop. It is written in plain HTML, CSS and JavaScript with no framework and no build step, so every piece of behavior is code I wrote myself and can explain.",
          "It has grown through many versions. Version 16 refined the card hierarchy and spacing. Version 17 was a complete redesign, with the four-tab app shell, light and dark themes, PIN security with auto-lock, the insights engine, the weekly comparison chart and CSV/JSON import. It is now at v18.",
        ],
        decisions: [
          {
            title: "Everything stays in localStorage",
            text: "The expense ledger, budget, theme and PIN hash all live on the device. With no accounts, backend or sync, privacy comes from how the app is built, not from a promise.",
          },
          {
            title: "No framework",
            text: "Vanilla JavaScript keeps the app small and fast, and taught me how state, rendering and DOM updates really work.",
          },
          {
            title: "Offline-first with a service worker",
            text: "The service worker caches the app shell and libraries, serves them instantly and refreshes them in the background. Cache names are tied to the app version, so old caches are removed on update.",
          },
          {
            title: "Security that is real",
            text: "The PIN is salted and hashed with the browser's Web Crypto API, and the lockout survives a page refresh, so it cannot be bypassed by reloading.",
          },
        ],
        stackLabel: "Built with",
        stack: [
          "HTML5",
          "CSS3",
          "Vanilla JavaScript",
          "Chart.js",
          "jsPDF",
          "Service Worker",
          "localStorage",
          "Web App Manifest",
          "Cloudflare Pages",
          "Git & GitHub",
        ],
      },
      hard: {
        title: "Search and filtering that stays accurate.",
        text: "It began as a humble text box. Making it accurate and dependable on a huge history was the hard part, and it humbled me a little. Search had to match description, amount, formatted date and category, work together with sorting and the category filter, and stay fast as the data grew. I debounced the input and used keyed list diffing, so results update without flicker even when the list is long.",
      },
      outcome: {
        body: "FinTrack is the project I'm proudest of: a complete app, from design to security to offline support, built without a framework. Yes, on purpose. No, I'm not sorry.",
        stats: [
          { value: "v18.0", label: "Current version" },
          { value: "6", label: "Insight cards" },
          { value: "3", label: "Chart types" },
          { value: "SHA-256", label: "PIN hashing" },
        ],
      },
      next: [
        "Income tracking and full balance management",
        "Multiple budgets and savings goals",
        "Multi-currency support",
        "Automatic logging of recurring expenses",
      ],
    },

    /* ---------- 02 · NOVIQ ---------- */
    {
      id: "noviq",
      type: "Product",
      title: "NOVIQ",
      tagline: "Word & text packs and developer posters, made in India",
      status: "Live · Storefront",
      lead: "A store for learners and builders: interview and exam notes, README templates, content drafts and print-ready developer posters, with a free library to try first. Files you use, not just read.",
      meta: [
        ["Role", "Designer & developer"],
        ["Timeline", "Nov 2026"],
        ["Catalogue", "14 resources, 4 categories"],
        ["Built with", "HTML, CSS, JavaScript"],
      ],
      image: {
        src: "../assets/Project_Images/noviq_img.webp",
        alt: "NOVIQ home page preview with the headline Study. Create. Ship. and featured resource cards",
      },
      links: [
        {
          label: "Open the site",
          href: "https://noviq.ayushrathour.site/",
        },
        {
          label: "Source on GitHub",
          href: "https://github.com/ayush-rathour/noviq",
        },
      ],
      why: {
        title: "Good resources exist.|Usable ones are rare.",
        body: [
          "After learning HTML, CSS, Git, Python and C in public, I wanted to turn it into resources other beginners could actually use. Too many study materials are pretty to read and awkward to use, and they hide the basics: what you get, in which format and what you're allowed to do with it.",
          "NOVIQ puts those answers first. Every pack states its contents, formats and licence before you pay, and the files open in Word, Google Docs, Notepad or any editor, so you can edit them, publish from them or print them.",
        ],
        points: [
          "Contents, formats and licence stated up front",
          "Word and text files that open anywhere, plus print-ready PDF and PNG posters",
          "A free library to judge the quality before you buy",
          "Bundles that group related packs at a saving",
        ],
      },
      how: {
        title: "Browse, pay,|then download.",
        intro:
          "NOVIQ is a multi-page storefront with no accounts. A visitor can explore, try something free and order a pack by UPI, and every order is handled personally.",
        steps: [
          {
            title: "Explore",
            text: "Browse 14 resources across four collections: Study, Content, Templates and Posters. Search by title or topic, or open a bundle.",
          },
          {
            title: "Check the details",
            text: "Each product page lists the contents, the file formats and the licence, and most show a sample excerpt before you pay.",
          },
          {
            title: "Try something free",
            text: "The free library has Word and text downloads that come straight from the page, so a visitor can judge the quality first.",
          },
          {
            title: "Pay by UPI",
            text: "Choosing Buy now shows a QR code. Scan it, or tap to pay from a phone.",
          },
          {
            title: "Confirm the payment",
            text: "The visitor enters an email address and the 12-digit UPI transaction ID, which tells me exactly which payment to match.",
          },
          {
            title: "Receive the files",
            text: "Once the payment is confirmed, the files are emailed privately. If something is faulty, it gets fixed or replaced.",
          },
        ],
      },
      built: {
        title: "Content as data,|not copy and paste.",
        body: [
          "I made the first commit on 4 November 2026. By 11 November the project had grown from a first layout into a full storefront with a catalogue, free library, bundles and a refund policy. It is plain HTML, CSS and JavaScript with no framework and no build step.",
          "Products and categories live in JSON files, and the pages render from them. Adding a resource means adding one entry, and the explore page, search, bundles and free library all pick it up.",
        ],
        decisions: [
          {
            title: "One catalogue, many pages",
            text: "A single data file feeds the explore page, product pages, bundles and free library, so each fact is written once and cannot drift out of sync.",
          },
          {
            title: "Orders handled by hand",
            text: "There is no payment gateway. The buyer pays by UPI, I match the transaction ID and email the files myself, so every customer knows who has their order. The trade-off is speed, which is why automatic delivery is on the list.",
          },
          {
            title: "A licence on every pack",
            text: "Buyers can edit and publish the content, but not resell or share the files. Saying so on each product page avoids awkward questions later.",
          },
          {
            title: "Clear terms from day one",
            text: "A refund policy states plainly when a full refund applies, covering faulty or undeliverable files and duplicate payments, because digital files cannot be handed back.",
          },
        ],
        stackLabel: "Built with",
        stack: [
          "HTML5",
          "CSS3",
          "Vanilla JavaScript",
          "JSON data files",
          "UPI payments",
          "Web3Forms",
          "Web App Manifest",
          "Git & GitHub",
          "Cloudflare Pages",
        ],
      },
      hard: {
        title: "Making a manual payment feel trustworthy.",
        text: "Without a payment gateway, a stranger has to pay a small shop by QR code and wait for a human to reply. That only works if every step is obvious. The order flow had to say what to do, what happens next and what to do if something goes wrong, so it became three short steps, a visible refund policy and a contact page. Designing for trust took more care than designing the pages.",
      },
      outcome: {
        body: "NOVIQ went from first commit to a full storefront in a week, and it has been refined since, from what it sells to how it takes orders. It's a young project, so the numbers below describe what exists today, not traction. It's also the first product I've designed, written and shipped end to end as a store, not just an app.",
        stats: [
          { value: "14", label: "Resources" },
          { value: "4", label: "Collections" },
          { value: "4", label: "File formats" },
          { value: "₹0", label: "Free library" },
        ],
      },
      next: [
        "Deliver files automatically once a payment is confirmed",
        "Add buyer reviews as the first orders come in",
        "Grow the library with new packs, bundles and posters",
      ],
    },

    /* ---------- 03 · Link Space ---------- */
    {
      id: "link-space",
      type: "Personal web",
      title: "Link Space",
      tagline: "One link for everything I make",
      status: "Live · Link hub",
      lead: "One page that gathers my portfolio, projects and socials, so when someone asks where to find my stuff I send one short link instead of a novel.",
      meta: [
        ["Role", "Designer & developer"],
        ["Type", "Personal link hub"],
        ["Built with", "HTML, CSS, JavaScript"],
        ["Address", "links.ayushrathour.site"],
      ],
      image: {
        src: "../assets/Project_Images/link_space_img.webp",
        alt: "Link Space personal link hub preview",
      },
      links: [
        {
          label: "Visit Link Space",
          href: "https://links.ayushrathour.site",
        },
      ],
      why: {
        title: "My work lives in many places.|Sharing it shouldn't.",
        body: [
          "Over time my work spread across a portfolio, a finance app, a resource store, GitHub and a few social profiles. Every time someone asked where to find it, I pasted a small avalanche of links.",
          "Link Space replaces that list with one address. It's a small, fast page whose only job is to point people the right way, whether they're a recruiter, a collaborator or a friend.",
        ],
        points: [
          "One short link to share anywhere",
          "Portfolio, projects and profiles gathered together",
          "Loads fast and reads clearly on a phone",
          "Matches the look of the rest of my work",
        ],
      },
      how: {
        title: "One page,|a few clear doors.",
        intro:
          "Link Space is deliberately simple. A visitor lands on the page, sees who I am and picks where to go next, with no menu to learn and nothing to sign up for.",
        steps: [
          {
            title: "Land",
            text: "The page opens with a short introduction, so a visitor knows whose space it is within a second.",
          },
          {
            title: "Choose",
            text: "Links are grouped by purpose, such as my portfolio, projects and social profiles, so the right one is easy to spot.",
          },
          {
            title: "Go",
            text: "Each link opens the real destination in a new tab, so Link Space stays open as a home base to come back to.",
          },
          {
            title: "Share",
            text: "The address is short enough to put in a bio, a message or on a card, and it never needs to change when the pages behind it do.",
          },
        ],
      },
      built: {
        title: "Small on purpose,|easy to keep current.",
        body: [
          "Link Space is plain HTML, CSS and JavaScript with no framework and no build step, in the same spirit as the rest of my projects. A page this small does not need more, and fewer moving parts means fewer things that can break.",
          "It lives on its own subdomain next to my portfolio, so the whole set of sites feels like one family while each can change on its own.",
        ],
        decisions: [
          {
            title: "A subdomain of its own",
            text: "Keeping it at links.ayushrathour.site makes the address easy to remember and keeps it separate from the portfolio, so either can change freely.",
          },
          {
            title: "No framework",
            text: "A single page with a handful of links is best served by plain code. It loads instantly and is simple to edit when a new link is needed.",
          },
          {
            title: "Links open in new tabs",
            text: "Visitors can follow a link and still have Link Space waiting when they return, which suits a page whose purpose is to send people elsewhere.",
          },
          {
            title: "Mobile first",
            text: "Most people will open this link from a bio or a message on their phone, so the layout is designed for a small screen first.",
          },
        ],
        stackLabel: "Built with",
        stack: [
          "HTML5",
          "CSS3",
          "Vanilla JavaScript",
          "Responsive layout",
          "Cloudflare Pages",
          "Git & GitHub",
        ],
      },
      hard: {
        title: "Deciding what to leave out.",
        text: "With a page this small, the hard part was restraint. It's tempting to add every profile, project and achievement, but a link hub that shows everything stops being a shortcut. Saying no is a skill, apparently. Choosing the few links that matter most, grouping them clearly and keeping the page quick to scan took more thought than building it.",
      },
      outcome: {
        body: "Link Space is a small project with a clear job: one address that opens the rest of my work. It also made me practise a skill that matters in bigger projects: deciding what a page is for, then saying no to everything else.",
        stats: [
          { value: "1", label: "Link to share" },
          { value: "Live", label: "Status" },
          { value: "0", label: "Frameworks" },
        ],
      },
      next: [
        "Keep the link list current as new projects ship",
        "Add a short line describing each destination",
        "Refresh the look to match the latest portfolio design",
      ],
    },

    /* ---------- 04 · Varun's Artist Portfolio ---------- */
    {
      id: "varun-portfolio",
      type: "Client work",
      title: "Varun's Artist Portfolio",
      tagline: "A shop window for his sketches",
      status: "Paid · Archived",
      lead: "A place where Varun could show off his sketch art and take orders. My first paid project, built with Shaurya and launched in seven days. Yes, seven.",
      meta: [
        ["Role", "UI/UX & navigation"],
        ["Timeline", "7 days to first launch"],
        ["Delivered", "July 2025"],
        ["Team", "With Shaurya"],
      ],
      image: {
        src: "../assets/Project_Images/varun_ptf.webp",
        alt: "Preview of Varun's artist portfolio",
      },
      links: [],
      why: {
        title: "An artist needs a shop window,|not just a wall of pictures.",
        body: [
          "Varun works with sketch art and needed one place to show it and to collect orders. Visitors arrive to look at the work first, so everything else, including ordering, has to feel like a natural next step instead of something in the way.",
          "A page full of artwork is also heavy. It had to load quickly and work comfortably on phones as well as laptops.",
        ],
        points: [
          "The artwork comes first, the interface second",
          "A simple way for visitors to place orders",
          "Many artworks that still load quickly",
          "A comfortable experience on every screen size",
        ],
      },
      how: {
        title: "Design that stays|out of the way.",
        intro:
          "Four ideas shaped the interface and the interaction on the site.",
        steps: [
          {
            title: "Lead with the art",
            text: "Spacing and hierarchy are arranged so the eye lands on the sketches before anything else.",
          },
          {
            title: "Navigate without friction",
            text: "JavaScript-driven navigation moves visitors smoothly between sections, so exploring feels effortless.",
          },
          {
            title: "Load many artworks quickly",
            text: "Speed was treated as part of the design, because a slow gallery would undermine the art itself.",
          },
          {
            title: "Adapt to every screen",
            text: "The layout is responsive, so the artwork keeps its impact from small phones to large displays.",
          },
        ],
      },
      built: {
        title: "My first real|client project.",
        body: [
          "Shaurya built the basic foundation of the site. I worked on the UI/UX enhancement and the JavaScript navigation. Together we delivered the first launch in seven days, working with limited resources and tools.",
          "It was my first paid project: real requirements, a deadline and a client to keep happy. Varun was pleased with the result and gave positive feedback.",
        ],
        decisions: [
          {
            title: "Split the work by strength",
            text: "Shaurya owned the foundation while I owned the UX and navigation, so we could work in parallel within a very short deadline.",
          },
          {
            title: "Subtle, mood-led animation",
            text: "Movement was kept gentle and designed to echo the mood of the artwork, never to compete with it.",
          },
          {
            title: "Speed as a requirement",
            text: "With so many images on the page, load time shaped decisions throughout the build.",
          },
        ],
        stackLabel: "Focus areas",
        stack: [
          "UI/UX design",
          "JavaScript navigation",
          "Responsive design",
          "Animation",
          "Collaboration",
          "Client delivery",
        ],
      },
      hard: {
        title: "Loading all the art quickly.",
        text: "A portfolio of artwork means a lot of images. Getting them all to load quickly, inside a seven-day schedule and with limited tools, was the hardest part, and the one that most changed how the site felt. Nobody likes a spinner.",
      },
      outcome: {
        body: "The site launched within a week and the client was happy. It's since been archived, so no live link, but the preview on the Projects page shows how it looked. It was good, I swear.",
        stats: [
          { value: "7 days", label: "To first launch" },
          { value: "1st", label: "Paid client project" },
          { value: "Jul 2025", label: "Delivered" },
        ],
      },
      next: [
        "Add a short walkthrough video of the archived site",
        "Ask Varun for a written testimonial",
        "Document the image-loading approach for future projects",
      ],
    },

    /* ---------- 05 · Shaurya's Developer Portfolio ---------- */
    {
      id: "shaurya-portfolio",
      type: "Collaboration",
      title: "Shaurya's Developer Portfolio",
      tagline: "Responsive, refined and smoother",
      status: "Archived",
      lead: "A glow-up for an existing developer portfolio: stronger responsive layout, better UI/UX and scroll-triggered transitions for a smoother ride.",
      meta: [
        ["Role", "UI/UX & responsiveness"],
        ["Focus", "Responsive layout, transitions"],
        ["Type", "Collaboration"],
        ["Team", "With Shaurya"],
      ],
      image: {
        src: "../assets/Project_Images/shaurya_ptf.webp",
        alt: "Preview of Shaurya's developer portfolio",
      },
      links: [],
      why: {
        title: "A portfolio is judged|in the first few seconds.",
        body: [
          "A developer's portfolio is often the first thing a recruiter or client opens, and very often on a phone. If the layout breaks or the interface feels rough, the work behind it gets judged by that first impression.",
          "Shaurya's portfolio already had the content. The two areas that needed the most work were responsiveness and the overall UI/UX.",
        ],
        points: [
          "A layout that holds up on every screen size",
          "A cleaner, more consistent interface",
          "Smoother movement between sections",
          "No rebuild, only careful improvement",
        ],
      },
      how: {
        title: "Refine what is there,|then add flow.",
        intro:
          "The work followed a simple order: fix the foundations, then add movement.",
        steps: [
          {
            title: "Review the interface",
            text: "Go through each section to find where spacing, hierarchy and styling felt inconsistent.",
          },
          {
            title: "Fix responsiveness",
            text: "Rework how the layout behaves across screen sizes, starting with small screens.",
          },
          {
            title: "Add scroll transitions",
            text: "Introduce transitions triggered by scrolling, built with suitable libraries, so content arrives smoothly as the visitor moves down the page.",
          },
          {
            title: "Keep it light",
            text: "Check that the new motion stays subtle and does not get in the way of reading.",
          },
        ],
      },
      built: {
        title: "Collaboration over|reinvention.",
        body: [
          "I worked with Shaurya to refine the portfolio's interface, improve its responsiveness and add scroll-triggered transitions.",
          "Working inside someone else's project taught me to respect existing decisions and to make changes that fit the design instead of overwriting it.",
        ],
        decisions: [
          {
            title: "Polish over rebuild",
            text: "Improving what already worked kept the portfolio recognizably Shaurya's while making it feel more finished.",
          },
          {
            title: "Use libraries where they help",
            text: "For the scroll-triggered transitions I used established libraries instead of reinventing them, which saved time and kept the behavior reliable.",
          },
          {
            title: "Responsive as a core requirement",
            text: "Responsive behavior was treated as a main goal of the project, not a final check.",
          },
        ],
        stackLabel: "Focus areas",
        stack: [
          "UI/UX",
          "Responsive design",
          "Scroll transitions",
          "Libraries",
          "Collaboration",
        ],
      },
      hard: {
        title: "Making it responsive.",
        text: "Making the layout behave on every screen size was the hardest part, and also the part that improved the result most. Responsive design: never fun, always worth it.",
      },
      outcome: {
        body: "The portfolio shipped with a stronger responsive layout, a cleaner interface and smoother transitions. It's now archived, so there's no live link, just my word and a preview.",
        stats: [
          { value: "Responsive", label: "Main improvement" },
          { value: "UI/UX", label: "Refinement focus" },
          { value: "Archived", label: "No live link" },
        ],
      },
      next: [
        "Write up the responsive fixes as notes for my own projects",
        "Reuse the transition approach in my own portfolio",
      ],
    },

    /* ---------- 06 · DevLog ---------- */
    {
      id: "devlog",
      type: "Web app",
      title: "DevLog",
      tagline: "A personal record of my development journey",
      status: "Live · Daily log",
      lead: "A daily journal for my dev work, one day at a time. I log what I built and learned, and DevLog turns it into a calendar, a 26-week activity grid, streaks, tag insights and a searchable timeline I can look back on or export as a PDF. Accountability, but with charts.",
      meta: [
        ["Role", "Designer & developer"],
        ["Timeline", "Nov 2026"],
        ["Type", "Daily developer journal"],
        ["Address", "devlog.ayushrathour.site"],
      ],
      image: {
        src: "../assets/Project_Images/devlog_img.webp",
        alt: "DevLog home page preview with the headline Building. Learning. Documenting., a weekly view and a 26-week activity grid",
      },
      links: [
        {
          label: "Open DevLog",
          href: "https://devlog.ayushrathour.site",
        },
        {
          label: "Source on GitHub",
          href: "https://github.com/ayush-rathour/devlog",
        },
      ],
      why: {
        title: "Progress is easy to forget.|A log makes it obvious.",
        body: [
          "While learning in public I kept finishing small things and forgetting them: a bug fixed, a concept that finally clicked, a feature shipped. Weeks later I couldn't say what I'd actually done. Embarrassing.",
          "DevLog gives those small wins a home. One short entry a day builds a record I can scroll back through, and the habit of writing it keeps me consistent. Tags then show where my time really went.",
        ],
        points: [
          "Log what I did each day in a few lines",
          "See consistency at a glance with streaks and an activity grid",
          "See where my time went, by tag, for all time, this year or this month",
          "Search and filter the timeline by year and month, and export it as a PDF",
        ],
      },
      how: {
        title: "Log it,|then look back.",
        intro:
          "DevLog is built around a daily habit. Adding an entry takes a moment, and everything else is generated from those entries.",
        steps: [
          {
            title: "Log today",
            text: "A badge on the home page shows whether today is logged and how many things I got done, so the habit is always in view.",
          },
          {
            title: "Check the week",
            text: "A This week strip shows the current seven days, with today highlighted.",
          },
          {
            title: "Read the grid",
            text: "A Last 26 weeks grid shades each day from less to more by how much I logged, in the same spirit as a GitHub contribution graph.",
          },
          {
            title: "Browse the calendar",
            text: "A month calendar lets me step between months and switch the year to see what happened on any day.",
          },
          {
            title: "See where the time went",
            text: "The Insights view draws a bubble for each tag, sized by the days I logged it, with lines joining tags used on the same day. A caption names the pair used together most often, and a switch limits it to all time, this year or this month.",
          },
          {
            title: "Search the timeline",
            text: "The timeline lists every entry. Pressing the slash key jumps to search, and filters narrow it by year and month.",
          },
        ],
      },
      built: {
        title: "Small entries,|big picture.",
        body: [
          "DevLog is a plain web app with separate views for the calendar, insights and timeline. Entries live in a single data.json file, and every number on the page, from the streak to the activity grid to the tag bubbles, is calculated from it, so there is one source of truth.",
          "It lives on its own subdomain next to my portfolio and shares its look: clean cards, a calm accent and a bold headline.",
        ],
        decisions: [
          {
            title: "One entry, many views",
            text: "Entries are written once. The calendar, activity grid, insights, timeline and PDF are all generated from them, so they can never disagree.",
          },
          {
            title: "Tags that connect",
            text: "Each entry carries tags, and the insights view links tags that appeared on the same day. It shows which topics I tend to learn together, not just how long I spent.",
          },
          {
            title: "A familiar grid",
            text: "Shading days from less to more borrows a pattern developers already read at a glance, so no explanation is needed.",
          },
          {
            title: "Keyboard-friendly search",
            text: "The slash shortcut for search is a small habit borrowed from tools developers already use, and it keeps looking things up fast.",
          },
        ],
        stackLabel: "Built with",
        stack: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "JSON data file",
          "Responsive layout",
          "PDF export",
          "Git & GitHub",
        ],
      },
      hard: {
        title: "Making a habit tool that does not nag.",
        text: "The hard part was deciding what counts. A streak that resets harshly feels like a punishment, and one that's too forgiving means nothing. Streak design is weirdly philosophical. Settling on clear rules for what counts as a logged day, then keeping the grid, the cards, the calendar and the tag insights all in agreement with those rules, took more care than drawing any of the screens.",
      },
      outcome: {
        body: "DevLog is young, so the numbers describe what exists today, not long-term use. It started as a grid and a calendar and has grown tag insights and search since. It's the tool I wanted for my own learning, and my first project built around a daily habit instead of a one-off product.",
        stats: [
          { value: "26", label: "Weeks in the grid" },
          { value: "3", label: "Views: calendar, insights, timeline" },
          { value: "3", label: "Insight ranges" },
          { value: "PDF", label: "Export" },
        ],
      },
      next: [
        "Show weekly and monthly summaries in the insights view",
        "Link entries to the commits and projects they relate to",
        "Chart how my tags shift over the months",
      ],
    },

    /* ---------- 07 · Plainly ---------- */
    {
      id: "plainly",
      type: "Notes site",
      title: "Plainly",
      tagline: "Plain-English notes on how the web works",
      status: "Live · 50 notes",
      lead: "Fifty short notes that explain how the web works without the jargon wall, from how the internet actually works to Git, design, security and AI. Every note has a level, a reading time and its own two-ink illustration. Learning in public, but readable.",
      meta: [
        ["Role", "Writer, designer & developer"],
        ["Timeline", "Dec 2026"],
        ["Library", "50 notes, 5 topics"],
        ["Address", "plainly.ayushrathour.site"],
      ],
      image: {
        src: "../assets/Project_Images/plainly_img.webp",
        alt: "Plainly home page with a grid of notes, topic filters and two-colour illustrations, headed by How the Internet Actually Works",
      },
      links: [
        {
          label: "Read Plainly",
          href: "https://plainly.ayushrathour.site/",
        },
      ],
      why: {
        title: "The web is explained badly.|It doesn't have to be.",
        body: [
          "When I started learning on a phone in 2022, most explanations of how the web works assumed I already knew the words they were using. Things like DNS, APIs, Git and databases are simple ideas wrapped in vocabulary.",
          "Plainly is the explanation I wanted back then. Each note takes one idea and says it in plain English, so a beginner can finish it and actually know something new, in a few minutes.",
        ],
        points: [
          "One idea per note, in everyday words",
          "A level and a reading time on every note, so you know what you are starting",
          "Five topics: Development, Technology, Design, Security and AI",
          "Search, a Random note and a Glossary for when you get stuck on a word",
        ],
      },
      how: {
        title: "Pick a note,|read it plainly.",
        intro:
          "Plainly is deliberately simple. A visitor lands on the notes, picks one and reads it, with no account and nothing to install.",
        steps: [
          {
            title: "Browse the notes",
            text: "The home page opens on a featured note, with a grid of the rest. Topic filters show how many notes each holds: Development 14, Technology 10, Design 8, Security 9 and AI 9.",
          },
          {
            title: "Check the level and time",
            text: "Every card shows whether the note is Beginner or Intermediate, marked with dots, and how many minutes it takes to read.",
          },
          {
            title: "Search for a question",
            text: "A Search page finds notes by what you are wondering about, rather than by a title you would have to guess.",
          },
          {
            title: "Feel lucky",
            text: "Random opens a note you did not plan to read, which is how I like to learn things I did not know I wanted to know.",
          },
          {
            title: "Look up a word",
            text: "The Glossary explains the jargon in one place, so a hard term never stops a note halfway.",
          },
        ],
      },
      built: {
        title: "Writing first,|code second.",
        body: [
          "Plainly is a small site built with HTML, CSS and JavaScript, and it lives on its own subdomain next to my portfolio. The notes are rendered in the browser, and a skip link lets keyboard users jump straight to them.",
          "The look is deliberately quiet: a light page, a strong headline typeface and one illustration per note, so the writing stays in front.",
        ],
        decisions: [
          {
            title: "Two inks per note",
            text: "Each illustration is made from overlapping shapes in two colours, like a two-colour print. It gives all 50 notes a shared look without needing 50 different styles.",
          },
          {
            title: "Levels, not gatekeeping",
            text: "Marking a note Beginner or Intermediate, with its reading time, lets people choose for themselves instead of guessing if a note is for them.",
          },
          {
            title: "Four ways in",
            text: "Notes, Search, Random and Glossary cover different ways of learning: browsing, asking, wandering and looking up a word.",
          },
          {
            title: "Accessible from the start",
            text: "A skip-to-content link and a clear message when JavaScript is off are small details that make the page easier to use for more people.",
          },
        ],
        stackLabel: "Built with",
        stack: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Responsive layout",
          "Git & GitHub",
        ],
      },
      hard: {
        title: "Explaining simply is harder than explaining.",
        text: "Writing something short and plain is harder than writing something long and technical. Each note needs one clear idea, an honest level of detail and an everyday comparison that does not mislead, and fifty of them need to sound like the same person at the same level. Cutting a note down until a beginner can follow it, without making it wrong, took more passes than building the site.",
      },
      outcome: {
        body: "Plainly is new, so there are no traffic numbers to show. It's the project where I practise the skill I care about most: explaining what I've learned so that someone else can use it.",
        stats: [
          { value: "50", label: "Notes" },
          { value: "5", label: "Topics" },
          { value: "4", label: "Ways in: notes, search, random, glossary" },
        ],
      },
      next: [
        "Keep adding notes on the questions beginners ask most",
        "Put each note's text in the page itself so search engines can read it too",
        "Link notes to the NOVIQ pack or project that goes deeper",
      ],
    },

    /* ---------- 08 · Python Utilities ---------- */
    {
      id: "python-utilities",
      type: "Python",
      title: "Python Utilities",
      tagline: "Mini projects for everyday problems",
      status: "CLI tools",
      lead: "A pile of beginner-friendly command-line projects from my Python days, from a calculator and converters to ATM, ticket-booking and billing systems. No buttons. Only vibes and input().",
      meta: [
        ["Role", "Author"],
        ["Started", "June 2024"],
        ["In the repo", "14 programs"],
        ["Language", "Python 3"],
      ],
      image: {
        src: "../assets/Project_Images/python_img.webp",
        alt: "Python Utilities collection preview",
      },
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/ayush-rathour/python-projects",
        },
      ],
      why: {
        title: "Learn on problems|you can recognize.",
        body: [
          "I started learning Python in June 2024 and wanted practice with problems I could understand straight away. Tip calculators, converters, ATMs and booking systems are all things people use, which makes it easy to tell whether a program does the right thing.",
          "Small console programs are a good way to learn. They use functions, loops, conditionals and user input, and they make you think about the person at the keyboard.",
        ],
        points: [
          "Practice with familiar, real-world problems",
          "Functions, loops, conditions and input in every program",
          "Python's standard library only, with nothing to install",
          "Output written for the person using it",
        ],
      },
      how: {
        title: "Run it,|answer, get the result.",
        intro: "Every program follows the same simple pattern in the terminal.",
        steps: [
          {
            title: "Launch the program",
            text: "Run the script with Python 3 from the command line.",
          },
          {
            title: "Enter your values",
            text: "The program asks for what it needs, such as an amount, a temperature or a booking choice.",
          },
          {
            title: "The logic runs",
            text: "Functions, loops and conditions do the calculation or process the request.",
          },
          {
            title: "Read the result",
            text: "The answer is printed in a clear, readable format, ready to use.",
          },
        ],
      },
      built: {
        title: "From small tools|to small systems.",
        body: [
          "The collection began with simple tools such as a calculator, converters and a tip calculator. It grew into larger console systems: ATM simulation, car rental, cinema and flight ticket booking, food delivery, restaurant services and mall billing.",
          "Each program is self-contained, uses only Python's standard library, and handles invalid input instead of crashing. The full set is available on GitHub.",
        ],
        decisions: [
          {
            title: "One program, one job",
            text: "Keeping each program focused made the logic easier to understand and improve.",
          },
          {
            title: "Standard library only",
            text: "No dependencies means anyone with Python 3 can download a program and run it immediately.",
          },
          {
            title: "Fixed rates in the converter",
            text: "The currency converter uses fixed rates instead of a live service, which keeps it simple and lets it work offline.",
          },
          {
            title: "Handle bad input",
            text: "Programs check what the user enters, so they behave like tools rather than fragile scripts.",
          },
        ],
        stackLabel: "Built with",
        stack: ["Python 3", "Standard library", "CLI", "Git & GitHub"],
      },
      hard: {
        title: "Making a script feel like a tool.",
        text: "A calculator is easy to make work once. The harder part is making it behave sensibly with unexpected input and present results clearly, and keeping that discipline as the programs grew from simple tools into larger systems.",
      },
      outcome: {
        body: "The collection gave me solid Python fundamentals and a habit of finishing small programs properly before starting bigger ones. Finishing things: underrated.",
        stats: [
          { value: "14", label: "Programs in the repo" },
          { value: "Python 3", label: "Language" },
          { value: "0", label: "Dependencies" },
        ],
      },
      next: [
        "Add automated tests for each program",
        "Package the best tools so they install as a single command",
        "Turn a favourite program into a small web version",
      ],
    },

    /* ---------- 09 · C Projects ---------- */
    {
      id: "c-projects",
      type: "C programming",
      title: "C Projects",
      tagline: "Fundamentals, written from scratch",
      status: "Foundations",
      lead: "A growing pile of console programs from my C adventures: an airline ticket booking system, an ATM banking system and a movie ticket booking system. Yes, I love booking things.",
      meta: [
        ["Role", "Author"],
        ["Started", "August 2026"],
        ["In the repo", "3 programs so far"],
        ["Tools", "VS Code, MinGW"],
      ],
      image: {
        src: "../assets/Project_Images/c_programming_img.webp",
        alt: "C Projects collection preview",
      },
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/ayush-rathour/c-projects",
        },
      ],
      why: {
        title: "Frameworks hide a lot.|C hides nothing.",
        body: [
          "Most of my earlier work sits on tools that handle memory and structure for me. In August 2026, alongside my first year of Computer Science and Engineering, I went back to C to see what's actually happening underneath. Spoiler: a lot.",
          "C makes you deal with logic and, later, memory directly. Learning it deliberately is an investment in every other language I will use.",
        ],
        points: [
          "A solid grasp of programming logic",
          "Confidence with variables, conditions, loops and functions",
          "A smooth write, compile, run and fix routine",
          "A base for pointers, memory and data structures next",
        ],
      },
      how: {
        title: "Write it, compile it,|run it.",
        intro:
          "Each program is a console application, built with the same simple workflow.",
        steps: [
          {
            title: "Write it",
            text: "Code the program in VS Code, using variables, conditionals, loops, functions and user input.",
          },
          {
            title: "Compile it",
            text: "Build it with the MinGW compiler and fix whatever the compiler reports.",
          },
          {
            title: "Run it",
            text: "Run the program in the terminal and try the cases a real user might try.",
          },
          {
            title: "Refine it",
            text: "Tidy the logic and the output, then commit the result to GitHub.",
          },
          {
            title: "Up next: pointers and memory",
            text: "Pointers, memory management and core data structures are where the collection goes next.",
          },
        ],
      },
      built: {
        title: "Fundamentals|before frameworks.",
        body: [
          "These programs are the practice stage of learning C: small console systems that apply the basics. I started in August 2026, and the code lives on GitHub, which also builds my version-control habits.",
          "Using realistic scenarios such as booking and banking gives each program a clear reason to exist and makes logic mistakes easy to spot.",
        ],
        decisions: [
          {
            title: "Real-world scenarios",
            text: "Airline, ATM and movie booking systems turn abstract exercises into programs with clear expected behavior.",
          },
          {
            title: "Standard C only",
            text: "Using the standard C libraries keeps the focus on the language itself.",
          },
          {
            title: "Public from the start",
            text: "Committing to GitHub as I go gives my C practice a real history.",
          },
        ],
        stackLabel: "Built with",
        stack: ["C", "MinGW", "VS Code", "Git & GitHub"],
      },
      hard: {
        title: "The hard part is still ahead.",
        text: "At this level things feel comfortable. The real challenge starts with pointers and memory management, which I'm learning now and which will shape the next programs. Wish me luck. And a debugger.",
      },
      outcome: {
        body: "A young collection and an honest start. It already shows the habit I care about most: going back to fundamentals on purpose, even when it's humbling.",
        stats: [
          { value: "3", label: "Programs so far" },
          { value: "Aug 2026", label: "Started" },
          { value: "C", label: "Language" },
        ],
      },
      next: [
        "Learn pointers and memory management",
        "Build core data structures from scratch",
        "Keep adding programs as the concepts grow",
      ],
    },
  ];

  /* =========================
     SETUP
  ========================= */

  const dialog = document.getElementById("case");
  const triggers = Array.from(document.querySelectorAll("[data-case]"));

  if (!dialog || !triggers.length) return;

  // Without <dialog> support the buttons would do nothing, so remove them.
  if (typeof dialog.showModal !== "function") {
    triggers.forEach((button) => button.remove());
    return;
  }

  const article = document.getElementById("case-content");
  const scroller = document.getElementById("case-scroll");
  const countEl = document.getElementById("case-count");
  const progressEl = document.getElementById("case-progress-bar");
  const prevBtn = document.getElementById("case-prev");
  const nextBtn = document.getElementById("case-next");
  const closeBtn = document.getElementById("case-close");

  if (!article || !scroller) return;

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const pad = (n) => String(n).padStart(2, "0");

  const esc = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  const ICON_ARROW =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10" /> <path d="M7 17 17 7" /></svg>';

  const ICON_DOWNLOAD =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" /></svg>';

  const ICON_NEXT =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /></svg>';

  // The five reading sections, in order.
  const SECTIONS = [
    ["why", "Why it exists"],
    ["how", "How it works"],
    ["built", "How it was built"],
    ["hard", "The hardest part"],
    ["outcome", "Outcome"],
  ];

  let current = -1;
  let lastTrigger = null;

  /* =========================
     RENDERING
  ========================= */

  // "Main part|muted part" -> main part <span>muted part</span>
  function heading(text) {
    const [main, rest] = text.split("|");

    return rest ? `${esc(main)} <span>${esc(rest)}</span>` : esc(main);
  }

  function sectionHead(index, text) {
    return `
      <p class="eyebrow">${pad(index + 1)} / ${esc(SECTIONS[index][1])}</p>
      <h3>${heading(text)}</h3>`;
  }

  function renderLink(link) {
    const external = /^https?:/.test(link.href);
    const attrs = [
      `href="${esc(link.href)}"`,
      external ? 'target="_blank" rel="noopener noreferrer"' : "",
      link.download ? "download" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return `<a class="text-link" ${attrs}>${esc(link.label)}${
      link.download ? ICON_DOWNLOAD : ICON_ARROW
    }</a>`;
  }

  function renderCase(index) {
    const c = CASES[index];
    const next = CASES[(index + 1) % CASES.length];

    return `
      <header class="case-hero">
        <p class="eyebrow">${pad(index + 1)} / ${esc(c.type)}</p>
        <h2 id="case-title">${esc(c.title)}<span>${esc(c.tagline)}</span></h2>
        <p class="case-lead">${esc(c.lead)}</p>
        <p class="case-status">${esc(c.status)}</p>

        <dl class="case-meta">
          ${c.meta
            .map(
              ([label, value]) =>
                `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`,
            )
            .join("")}
        </dl>

        <figure class="case-cover">
          <img src="${esc(c.image.src)}" alt="${esc(c.image.alt)}" width="1200" height="800" />
        </figure>
      </header>

      <nav class="case-jump" aria-label="Case study sections">
        ${SECTIONS.map(
          ([key, label]) =>
            `<button type="button" data-jump="${key}">${esc(label)}</button>`,
        ).join("")}
      </nav>

      <section class="case-section" id="case-sec-why" data-case-section="why">
        ${sectionHead(0, c.why.title)}
        <div class="case-prose">
          ${c.why.body.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
        <ul class="case-points">
          ${c.why.points.map((p) => `<li>${esc(p)}</li>`).join("")}
        </ul>
      </section>

      <section class="case-section" id="case-sec-how" data-case-section="how">
        ${sectionHead(1, c.how.title)}
        <div class="case-prose"><p>${esc(c.how.intro)}</p></div>
        <ol class="case-steps">
          ${c.how.steps
            .map(
              (step, i) => `
            <li>
              <span class="case-step-n">${pad(i + 1)}</span>
              <h4>${esc(step.title)}</h4>
              <p>${esc(step.text)}</p>
            </li>`,
            )
            .join("")}
        </ol>
      </section>

      <section class="case-section" id="case-sec-built" data-case-section="built">
        ${sectionHead(2, c.built.title)}
        <div class="case-prose">
          ${c.built.body.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
        <div class="case-decisions">
          ${c.built.decisions
            .map(
              (d) => `
            <article>
              <h4>${esc(d.title)}</h4>
              <p>${esc(d.text)}</p>
            </article>`,
            )
            .join("")}
        </div>
        <div class="case-stack">
          <span class="mono-label">${esc(c.built.stackLabel)}</span>
          <ul>
            ${c.built.stack.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </div>
      </section>

      <section class="case-section" id="case-sec-hard" data-case-section="hard">
        <div class="case-callout">
          <p class="eyebrow">04 / ${esc(SECTIONS[3][1])}</p>
          <h3>${heading(c.hard.title)}</h3>
          <p>${esc(c.hard.text)}</p>
        </div>
      </section>

      <section class="case-section" id="case-sec-outcome" data-case-section="outcome">
        <p class="eyebrow">05 / ${esc(SECTIONS[4][1])}</p>
        <h3>Where it ended up<span> and what is next.</span></h3>
        <div class="case-prose"><p>${esc(c.outcome.body)}</p></div>
        <ul class="case-stats">
          ${c.outcome.stats
            .map(
              (s) =>
                `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`,
            )
            .join("")}
        </ul>
        <div class="case-next-list">
          <span class="mono-label">WHAT I WOULD DO NEXT</span>
          <ul>
            ${c.next.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </div>
      </section>

      <footer class="case-foot">
        <div class="case-links">
          ${c.links.map(renderLink).join("")}
        </div>
        <button class="case-next" type="button" data-case-next>
          <span>Next: ${esc(next.title)}</span>
          ${ICON_NEXT}
        </button>
      </footer>`;
  }

  function show(index) {
    const total = CASES.length;

    current = index;
    article.innerHTML = renderCase(index);

    countEl.textContent = `CASE STUDY · ${pad(index + 1)} / ${pad(total)} · ${CASES[index].title}`;

    prevBtn.setAttribute(
      "aria-label",
      `Previous case study: ${CASES[(index - 1 + total) % total].title}`,
    );
    nextBtn.setAttribute(
      "aria-label",
      `Next case study: ${CASES[(index + 1) % total].title}`,
    );
  }

  /* =========================
     SCROLL FEEDBACK
     Reading progress line and the active section chip.
  ========================= */

  let ticking = false;

  function updateScroll() {
    ticking = false;

    const max = scroller.scrollHeight - scroller.clientHeight;
    const ratio = max > 0 ? Math.min(1, scroller.scrollTop / max) : 0;

    if (progressEl) progressEl.style.transform = `scaleX(${ratio})`;

    const top = scroller.getBoundingClientRect().top;
    let active = null;

    article.querySelectorAll("[data-case-section]").forEach((section) => {
      if (section.getBoundingClientRect().top - top <= 140) {
        active = section.dataset.caseSection;
      }
    });

    article.querySelectorAll("[data-jump]").forEach((chip) => {
      const on = chip.dataset.jump === active;

      chip.classList.toggle("is-active", on);

      if (on) chip.setAttribute("aria-current", "true");
      else chip.removeAttribute("aria-current");
    });
  }

  scroller.addEventListener(
    "scroll",
    () => {
      if (ticking) return;

      ticking = true;
      window.requestAnimationFrame(updateScroll);
    },
    { passive: true },
  );

  /* =========================
     OPEN / CLOSE / NAVIGATE
  ========================= */

  function setHash(id) {
    try {
      window.history.replaceState(null, "", `#case-${id}`);
    } catch {
      // History can be unavailable in sandboxed contexts. The overlay still works.
    }
  }

  function clearHash() {
    try {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    } catch {
      // See setHash.
    }
  }

  function open(id, trigger) {
    const index = CASES.findIndex((item) => item.id === id);

    if (index < 0) return;

    if (trigger) lastTrigger = trigger;

    show(index);

    if (!dialog.open) {
      dialog.showModal();
      document.body.classList.add("case-open");
    }

    scroller.scrollTop = 0;
    scroller.focus({ preventScroll: true });

    setHash(id);
    updateScroll();
  }

  function step(direction) {
    const total = CASES.length;
    const index = (current + direction + total) % total;

    show(index);

    scroller.scrollTop = 0;
    scroller.focus({ preventScroll: true });

    setHash(CASES[index].id);
    updateScroll();
  }

  triggers.forEach((button) => {
    button.addEventListener("click", () => open(button.dataset.case, button));
  });

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
  closeBtn.addEventListener("click", () => dialog.close());

  // One handler for everything rendered inside the case study.
  article.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const chip = target.closest("[data-jump]");

    if (chip) {
      const section = article.querySelector(
        `[data-case-section="${chip.dataset.jump}"]`,
      );

      if (section) {
        section.scrollIntoView({
          behavior: reducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      }

      return;
    }

    if (target.closest("[data-case-next]")) step(1);
  });

  // A click on the dark backdrop closes the overlay.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  });

  // Fires for the close button, Esc and backdrop clicks alike.
  dialog.addEventListener("close", () => {
    document.body.classList.remove("case-open");
    clearHash();

    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });

  /* =========================
     DEEP LINKS  (projects.html#case-fintrack)
  ========================= */

  function syncFromHash() {
    const match = window.location.hash.match(/^#case-(.+)$/);

    if (match) {
      open(decodeURIComponent(match[1]));
    } else if (dialog.open) {
      dialog.close();
    }
  }

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
})();
