# Alessandro Demo (dimuzzo)

Minimalist, multi-page personal portfolio built with semantic **HTML5**, modular **CSS3**, and vanilla **JavaScript (ES6+)**. Zero external frameworks required.

## Features

- **Lightweight Fluid Background**: offscreen low-resolution canvas simulation upscaled smoothly for subtle organic motion with minimal CPU/GPU usage.
- **Light & Night Modes**: instant monochrome theme switching saved via `localStorage`.
- **Circle Wipe Page Transitions**: circular `clip-path` close/open animations between pages, with automatic fallback for `prefers-reduced-motion`.
- **Responsive Navigation**: sticky top bar on desktop and a collapsible side drawer on mobile devices to save vertical screen space.
- **High-Contrast Typography**: single-font system (`Inter`) paired exclusively with the 8-bit pixel logo (`assets/mylogo.png`).

## Folder Structure

```text
portfolio/
├── index.html          # Home & Introduction
├── about.html          # Background & Overview
├── projects.html       # Selected Work & Software Projects
├── experience.html     # Work Experience & Internships
├── education.html      # Academic Background
├── skills.html         # Technologies & Technical Stack
├── contact.html        # Contact Channels & One-Click Email Copy
├── style.css           # Minimalist design tokens, Light/Night themes, circle transitions & mobile drawer
├── script.js           # Fluid canvas engine, theme switcher, circle navigation & drawer controls
├── README.md           # Documentation
└── assets/
    ├── mylogo.png      # 8-bit pixel-art logo & favicon
    ├── cv_english.pdf  # Curriculum Vitae (PDF)
    └── bsc_thesis.pdf  # Bachelor's Thesis (PDF)
```

---

## License

This portfolio is open source. Feel free to fork, study the code, and customize it for your own use.

---

Built with ❤️