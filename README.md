# Rajat Dongre — Portfolio

A responsive, single-page portfolio taking visual cues from the [Portfolite Framer template](https://www.framer.com/marketplace/templates/portfolite/): a dark, minimal hero, prominent project imagery, a profile and skills section, process steps, and a clear contact flow. The template's content and images have been replaced with Rajat's own portfolio, projects, and details. The site uses the `#E4EEEA`, `#A9CDB8`, `#3E8E7E`, and `#123B36` palette. A header control switches between dark and light themes and remembers the selection in local storage.

## File structure

```text
rajat-cosmos-portfolio/
├── index.html        # Page sections and content
├── css/
│   └── style.css     # Layout, responsive styles, artwork, and motion
├── js/
│   └── main.js       # Project gallery, filters, navigation, and scroll effects
├── projects/
│   └── niva-store/   # Bundled Niva storefront project
└── README.md         # Project notes and run instructions
```

## Motion and navigation

The fixed Three.js background adds low-contrast wireframe forms and floating particles behind the page. It responds gently to pointer movement, scroll position, and the selected theme. The hero keeps its separate interactive 3D centerpiece. Both scenes fall back cleanly when WebGL is unavailable and reduce motion when the visitor requests it.

The work gallery uses an editorial grid with animated 3D-style previews. The page includes a short process section, responsive skills list, education timeline, and keyboard-accessible FAQ disclosures.

Section links keep readable `#section` URLs, scroll below the sticky header, and create browser history entries. Back and forward restore the previous section, while the navigation marks the section currently in view. The active link underline and page progress bar follow the scroll position.

## Run

Open `index.html` in a modern browser. No build step is required. GSAP 3.15.0 (with ScrollTrigger), Lenis 1.3.30, and Three.js r128 load from CDNs, so an internet connection is needed for the scroll animation and WebGL centerpiece. The page keeps CSS artwork and browser-native reveal behavior as fallbacks if a library or WebGL is unavailable. Google Fonts are optional; system fonts are used if they cannot load.

The contact button opens the visitor's email app. Project cards open the existing live demo URLs in a new tab. The Niva Store card opens its bundled storefront from `projects/niva-store/`. Lenis drives smooth section navigation and feeds GSAP's ticker; GSAP and ScrollTrigger animate section reveals, project card staggers, hover tilt, and scroll parallax; Three.js renders both the interactive hero sculpture and the page-wide ambient 3D scene. Motion effects respect the visitor's reduced-motion preference.
