# Best Bridge Services — Website & Brand

Corporate marketing website and brand identity for **Best Bridge Services (BBS)**, an Italian consulting firm bridging heavy industrial engineering and modern technology.

## Project Structure

```
BBS/
├── brand/
│   ├── logo-primary.svg        # Horizontal logo (icon + wordmark) — for light backgrounds
│   ├── logo-dark.svg           # Horizontal logo — for dark/colored backgrounds
│   ├── logo-icon.svg           # Icon mark only — for square contexts, avatars
│   ├── logo-monochrome.svg     # Single-color version — for print/embossing
│   ├── favicon.svg             # Browser favicon (SVG, dark navy bg)
│   └── brand-guidelines.html  # Full brand guidelines (open in browser)
│
├── css/
│   └── main.css               # All styles — CSS custom properties, components, layout
│
├── js/
│   ├── i18n.js                # Internationalisation — EN/IT locale dictionaries
│   └── main.js                # Navigation, scroll animations, contact form, counters
│
├── index.html                 # Home — hero, services overview, stats, about teaser, CTA
├── about.html                 # About BBS — story, team, values, timeline
├── services-industrial.html   # Industrial Maintenance — paper machinery detail
├── services-it.html           # IT & Software — web, AI/ML, dashboards, automation
├── why-bbs.html               # Why BBS — 4 reasons in detail, comparison table
├── contact.html               # Contact — form + business info + FAQ
│
└── README.md                  # This file
```

## Running Locally

**Option 1 — Open directly (quickest)**
```bash
open index.html       # macOS
xdg-open index.html   # Linux
start index.html      # Windows
```
> Note: i18n, animations, and all features work with `file://` — no server required.

**Option 2 — Local dev server (recommended for development)**
```bash
# Python (built-in)
python3 -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code Live Server extension — right-click index.html → "Open with Live Server"
```
Then visit `http://localhost:8000`.

## Deployment

### Netlify (recommended — zero config)
1. Drag the entire `BBS/` folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Done — live URL in ~30 seconds

Or via CLI:
```bash
npm install -g netlify-cli
netlify deploy --dir . --prod
```

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
1. Push the folder contents to a GitHub repo
2. Settings → Pages → Source: main branch / root
3. Live at `https://username.github.io/repo-name/`

### Any static host
This is pure HTML/CSS/JS — upload the files to any web host (SiteGround, OVH, Aruba, etc.) via FTP. No server-side requirements.

## Customisation Guide

### Fill in placeholders
Search for `[Placeholder]` or `[Your ...]` in the HTML files and replace with real content:
- **Address**: `Via [Placeholder] 00, 00000 [City], Italy` — in `index.html`, all pages, `js/i18n.js`
- **Phone**: `+39 000 000 0000`
- **Email**: `info@bestbridgeservices.it` (or change to your real address)
- **Team names**: `[Founder Name]` in `about.html`
- **Map**: Replace the `[ Map embed ]` placeholder in `contact.html` with a Google Maps iframe

### Contact form backend
The form currently simulates submission. To make it functional, choose one:

**Formspree (easiest):**
```html
<!-- Replace <form id="contact-form" novalidate> with: -->
<form id="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
```

**Netlify Forms:**
```html
<form id="contact-form" netlify netlify-honeypot="bot-field">
<input type="hidden" name="form-name" value="contact"/>
```

### Colours
All brand colours are CSS custom properties in `css/main.css` (`:root` block at the top). Change them once to update the entire site.

### Adding Italian translation strings
All Italian copy is already in `js/i18n.js` under `locales.it`. Update the strings there. For content not yet covered by a `data-i18n` key, add the key to both `en` and `it` objects and add `data-i18n="your.key"` to the HTML element.

### Adding a new page
1. Copy any existing page as a template
2. Update the `<title>`, `<meta name="description">`, and `page-hero` content
3. Add a link in the nav and footer of all other pages
4. Optionally add a `data-nav-href="new-page.html"` attribute to the nav link for automatic active state

## Brand Summary

| Element | Value |
|---|---|
| Primary colour | `#1B3A5C` (Steel Blue) |
| Accent colour | `#E8A020` (Amber — the bridge arc) |
| Secondary | `#4A6275` (Slate) |
| Dark | `#0D1F2D` (Near-black) |
| Heading font | Barlow (Google Fonts) — 700, 800 |
| Body font | Inter (Google Fonts) — 400, 500 |
| Primary tagline | "Bridging Industry and Innovation" |
| Logo concept | Suspension bridge — industrial towers + amber arc cable |

See `brand/brand-guidelines.html` for the full visual identity system.
