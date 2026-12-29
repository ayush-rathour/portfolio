const gh = "https://github.com/ayush-rathour/";
const site = (n) => `https://${n}.ayushrathour.site/`;
const PROJECTS = [
  {
    id: "fintrack",
    name: "FinTrack",
    role: "Designer and developer",
    date: "October 2024",
    type: "HTML, CSS, JavaScript, PWA",
    live: site("fintrack"),
    code: gh + "fintrack",
    intro: "An expense tracker that lives entirely in your browser.",
    does: [
      "Log an expense in seconds",
      "Search, sort and filter a long history instantly",
      "Charts and insights that explain where the money goes",
    ],
    hard: "It began as a humble text box. Making it accurate and dependable on a huge history was the hard part, and it humbled me a little.",
    outcome:
      "FinTrack is the project I'm proudest of: a complete app, from design to security to offline support, built without a framework.",
  },
  {
    id: "techbrief",
    name: "TechBrief",
    role: "Designer and developer",
    date: "December 2026",
    type: "HTML, CSS, JavaScript, PWA",
    live: site("techbrief"),
    code: gh + "techbrief",
    intro:
      "Headlines and short summaries from ten tech publishers, in one quiet place.",
    does: [
      "Latest tech stories on one page, linked to the original reporting",
      "Search, plus filters by topic and publisher",
      "Saved stories and preferences that stay in your browser, with no account",
    ],
    hard: "Ten publishers send their feeds in different shapes. Turning them into short, clean summaries that end on whole sentences, and keeping the page useful when a feed fails, took the most care.",
    outcome:
      "TechBrief is live and installable, and saved and recent stories stay readable offline. Ten differently shaped feeds now arrive as one consistent reading list.",
  },
  {
    id: "readscape",
    name: "Readscape",
    role: "Designer and developer",
    date: "December 2026",
    type: "HTML, CSS, JavaScript, PWA",
    live: site("readscape"),
    code: gh + "readscape",
    intro:
      "Read any PDF like a real book, from a shelf that stays on your device.",
    does: [
      "A shelf that turns each PDF into a book, with its first page as the cover",
      "Page turns, bookmarks, zoom, text selection and keyboard shortcuts",
      "Books and reading progress saved in your browser, with no upload or account",
    ],
    hard: "Making paper feel real without making the reader slow. A page has to bend without stretching, while large PDFs stay within what a phone can draw, so only the pages near you are kept in memory.",
    outcome:
      "Readscape turns a PDF on your device into a book you can leaf through. It is live, installable and built on PDF.js, without a framework.",
  },
  {
    id: "plainly",
    name: "Plainly",
    role: "Writer, designer and developer",
    date: "December 2026",
    type: "HTML, CSS, JavaScript",
    live: site("plainly"),
    code: gh + "plainly",
    intro:
      "Fifty short notes that explain how the web works without the jargon wall.",
    does: [
      "One idea per note, in everyday words",
      "A level and a reading time on every note",
      "Five topics: Development, Technology, Design, Security and AI",
    ],
    hard: "Writing something short and plain is harder than writing something long and technical. Each note needs one clear idea and an everyday comparison that does not mislead, and fifty of them need to sound like the same person.",
    outcome:
      "Fifty notes across five topics are now online, each with a level and reading time so readers can pick where to start.",
  },
  {
    id: "noviq",
    name: "NOVIQ",
    role: "Designer and developer",
    date: "November 2026",
    type: "HTML, CSS, JavaScript, JSON",
    live: site("noviq"),
    code: gh + "noviq",
    intro:
      "A store for learners and builders, with a free library to try first.",
    does: [
      "Contents, formats and licence stated up front",
      "Word and text files that open anywhere, plus print-ready PDF and PNG posters",
      "A free library to judge the quality before you buy",
    ],
    hard: "Without a payment gateway, a stranger has to pay a small shop by QR code and wait for a human to reply. That only works if every step is obvious.",
    outcome:
      "NOVIQ went from first commit to a full storefront in a week, and it has been refined since.",
  },
  {
    id: "devlog",
    name: "DevLog",
    role: "Designer and developer",
    date: "November 2026",
    type: "HTML, CSS, JavaScript, JSON",
    live: site("devlog"),
    code: gh + "devlog",
    intro: "A daily journal for my dev work, one day at a time.",
    does: [
      "Log what I did each day in a few lines",
      "See consistency at a glance with streaks and an activity grid",
      "See where my time went, by tag",
    ],
    hard: "The hard part was deciding what counts. A streak that resets harshly feels like a punishment, and one that's too forgiving means nothing.",
    outcome:
      "DevLog gives my daily work a visible record: short entries, streaks, an activity grid and a breakdown of time by tag.",
  },
  {
    id: "python",
    name: "Python Utilities",
    role: "Author",
    date: "June 2024",
    type: "Python",
    code: gh + "python-projects",
    intro:
      "Command-line projects, from a calculator and converters to ATM, ticket-booking and billing systems.",
    does: [
      "Practice with familiar, real-world problems",
      "Functions, loops, conditions and input in every program",
      "Python's standard library only, with nothing to install",
    ],
    hard: "A calculator is easy to make work once. The harder part is making it behave sensibly with unexpected input and present results clearly.",
    outcome:
      "The collection gave me solid Python fundamentals and a habit of finishing small programs before starting bigger ones.",
  },
  {
    id: "c",
    name: "C Projects",
    role: "Author",
    date: "August 2026",
    type: "C",
    code: gh + "c-projects",
    intro:
      "Console programs: airline ticket booking, ATM banking and movie ticket booking.",
    does: [
      "A solid grasp of programming logic",
      "Confidence with variables, conditions, loops and functions",
      "A smooth write, compile, run and fix routine",
    ],
    hard: "The real challenge starts with pointers and memory management, which I'm learning now and which will shape the next programs.",
    outcome:
      "Three working console programs that strengthened my grip on logic and the compile-and-fix cycle, and set up my next step: pointers and memory.",
  },
];
