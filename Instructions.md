# ☕ Coffee Cafe — 3D Modern Website
## Business & Technical Requirements

---

## 📌 Project Overview

Build a **seamless, modern, 3D single-page website** for a premium coffee cafe. The site must feel immersive, cinematic, and buttery-smooth — every scroll, hover, and transition should feel intentional and luxurious. The stack is **React + HTML + CSS + JS**, with all animations powered by **GSAP (via CDN)**.

---

## 🏢 Business Requirements

### BR-01 — Brand Identity
- The cafe should have a **warm, premium, artisan** identity.
- Color palette: **deep espresso browns, warm creams, muted golds** as accent.
- Typography should feel editorial — pair a **serif display font** (e.g., Playfair Display) with a **clean sans-serif** (e.g., DM Sans) for body text.
- The brand voice is: *calm, confident, inviting, and slightly poetic*.

### BR-02 — Target Audience
- Urban coffee lovers aged 20–45.
- People who care about quality, craft, and aesthetics.
- Mobile and desktop users equally.

### BR-03 — Business Goals
- Drive **table reservations** and **online orders**.
- Showcase the **menu** with premium visual presentation.
- Build **brand trust** through storytelling ("Our Story" section).
- Drive **social media engagement** via footer links.

### BR-04 — Key Pages / Sections (Single Page)
| # | Section | Purpose |
|---|---------|---------|
| 1 | **Hero** | Cinematic first impression — 3D floating coffee cup or beans |
| 2 | **About / Our Story** | Brand storytelling with parallax text reveal |
| 3 | **Menu** | Interactive 3D card flip or scroll-reveal menu items |
| 4 | **Specialties / Featured** | Highlight 3 signature drinks with bold visuals |
| 5 | **Atmosphere** | Full-bleed image gallery / mood section |
| 6 | **Testimonials** | Customer quotes with smooth horizontal scroll |
| 7 | **Reservation / CTA** | Booking form or call-to-action |
| 8 | **Footer** | Hours, location, social links |

### BR-05 — Content Requirements
- All placeholder content should be realistic (real-sounding cafe name, real menu items like Flat White, Cold Brew, Cortado, etc.)
- Use high-quality **royalty-free image URLs** (Unsplash CDN) for all visuals.
- Include at least **8–10 menu items** across categories: Espresso, Filter, Cold, Pastries.

---

## ⚙️ Technical Requirements

### TR-01 — Tech Stack
```
Frontend Framework : React (via CDN — e.g., unpkg or esm.sh)
Markup             : HTML5 (semantic tags: <section>, <nav>, <article>)
Styling            : CSS3 (Custom Properties, Flexbox, Grid, @keyframes)
Logic              : Vanilla JS + React hooks (useState, useEffect, useRef)
Animation Engine   : GSAP 3.x via CDN (gsap.min.js + ScrollTrigger plugin)
3D Effects         : CSS 3D transforms + GSAP timeline for depth illusions
Fonts              : Google Fonts (loaded via <link> in <head>)
Icons              : Font Awesome or Lucide via CDN
```

### TR-02 — GSAP Implementation Rules
- Load GSAP via CDN in `index.html`:
  ```html
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  ```
- Register `ScrollTrigger` plugin: `gsap.registerPlugin(ScrollTrigger);`
- All GSAP animations must be initialized inside `useEffect` hooks with proper cleanup (`ctx.revert()` or kill on unmount).
- Use `gsap.context()` for scoped animations in React components.
- Use `gsap.timeline()` for sequenced intro animations.

### TR-03 — Animation Specifications
| Element | Animation Type | GSAP Method |
|---------|---------------|-------------|
| Hero headline | Letter-by-letter stagger reveal | `gsap.from()` with `stagger` |
| Hero 3D coffee object | Floating + subtle rotation loop | `gsap.to()` with `yoyo: true, repeat: -1` |
| Section titles | Slide up on scroll enter | `ScrollTrigger` + `gsap.from()` |
| Menu cards | 3D flip on hover | CSS `rotateY` + `gsap.to()` on `mouseenter` |
| Parallax images | Slow vertical drift on scroll | `ScrollTrigger` with `scrub: true` |
| Testimonials | Horizontal auto-scroll | `gsap.to(x)` infinite loop |
| Page loader | Fade out after 1.5s | `gsap.timeline()` sequence |
| Nav links | Underline draw on hover | `gsap.to(scaleX)` from 0 to 1 |
| CTA button | Pulse + scale on hover | `gsap.to(scale)` |
| Footer reveal | Staggered children fade in | `ScrollTrigger` + `stagger: 0.1` |

### TR-04 — 3D Visual Effects
- **Hero 3D Element**: Create a large stylized coffee cup using pure CSS (layered `div` elements with `border-radius`, `box-shadow`, `perspective`, `transform-style: preserve-3d`). Animate with GSAP `rotateY` and floating.
- **Menu Cards**: Use CSS `perspective: 1000px` + `transform-style: preserve-3d`. On hover, flip with `gsap.to(el, { rotateY: 180 })` to reveal price/description on the back.
- **Parallax Depth**: Multiple layers in the hero section (background, midground, foreground) moving at different `scrub` speeds for depth.
- **Text 3D Shadow**: Use CSS `text-shadow` with layered offsets to create depth on section headings.

### TR-05 — Component Architecture (React)
```
App.jsx
├── components/
│   ├── Loader.jsx          # Animated intro loader
│   ├── Navbar.jsx          # Sticky nav with scroll-aware behavior
│   ├── Hero.jsx            # Full-screen hero with 3D coffee + GSAP
│   ├── About.jsx           # Story section with parallax text
│   ├── Menu.jsx            # Menu grid with 3D flip cards
│   ├── Specialties.jsx     # Featured drinks with bold visuals
│   ├── Gallery.jsx         # Atmosphere / mood section
│   ├── Testimonials.jsx    # Horizontal scroll quotes
│   ├── Reservation.jsx     # CTA / booking section
│   └── Footer.jsx          # Links, hours, socials
└── styles/
    └── global.css          # CSS variables, resets, global styles
```

### TR-06 — CSS Architecture
- Use **CSS Custom Properties** for all colors, spacing, and font sizes:
  ```css
  :root {
    --color-espresso: #1a0a00;
    --color-cream: #f5ede3;
    --color-gold: #c9a96e;
    --color-dark: #0d0602;
    --font-display: 'Playfair Display', serif;
    --font-body: 'DM Sans', sans-serif;
    --transition-smooth: cubic-bezier(0.76, 0, 0.24, 1);
  }
  ```
- Use `clamp()` for fluid typography: `font-size: clamp(2rem, 5vw, 5rem);`
- Use CSS Grid for layout and Flexbox for component-level alignment.
- Smooth scrolling: `html { scroll-behavior: smooth; }`
- Custom scrollbar styling for webkit browsers.

### TR-07 — Performance Requirements
- **Lazy load** all images using `loading="lazy"` attribute.
- GSAP animations must only trigger when elements are **in the viewport** (use `ScrollTrigger`).
- No layout shifts — all animated elements must have fixed dimensions or min-height set.
- Page load target: **< 3 seconds** on average connection.
- Optimize Unsplash images with URL params (`?w=1200&q=80&auto=format`).

### TR-08 — Responsiveness
- **Breakpoints**:
  - Mobile: `< 768px`
  - Tablet: `768px – 1024px`
  - Desktop: `> 1024px`
- On mobile: disable heavy 3D flip animations; replace with simpler fade-ins.
- Hamburger menu on mobile with GSAP-animated slide-in drawer.
- All font sizes, spacing, and layouts must be fully fluid.

### TR-09 — Accessibility
- All images must have descriptive `alt` attributes.
- Interactive elements (buttons, links) must have `:focus-visible` styles.
- Color contrast ratio must meet **WCAG AA** (4.5:1 for body text).
- `prefers-reduced-motion` media query: wrap GSAP calls in a check and provide static fallback:
  ```js
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => { /* animations */ });
  ```

### TR-10 — Navbar Behavior
- Starts **transparent** over the hero; transitions to **solid dark** on scroll > 80px.
- Implement with GSAP:
  ```js
  ScrollTrigger.create({
    start: "top -80",
    onEnter: () => gsap.to(nav, { backgroundColor: "#0d0602", duration: 0.4 }),
    onLeaveBack: () => gsap.to(nav, { backgroundColor: "transparent", duration: 0.4 })
  });
  ```
- Active section highlighting via `ScrollTrigger` intersection detection.

---

## 🎨 Design Tokens Reference

| Token | Value | Usage |
|-------|-------|-------|
| `--color-espresso` | `#1a0a00` | Primary text, headings |
| `--color-cream` | `#f5ede3` | Background, light sections |
| `--color-gold` | `#c9a96e` | Accents, CTAs, highlights |
| `--color-dark` | `#0d0602` | Dark sections, footer |
| `--color-mid` | `#8b5e3c` | Secondary text, borders |
| `--font-display` | Playfair Display | All headings |
| `--font-body` | DM Sans | Body, nav, labels |
| `--radius-card` | `16px` | Cards, modals |
| `--shadow-warm` | `0 20px 60px rgba(26,10,0,0.15)` | Card shadows |

---

## 🗂️ File Deliverables

```
coffee-cafe/
├── index.html              # Entry point — loads React, GSAP CDN links
├── src/
│   ├── App.jsx
│   ├── components/         # All React components (see TR-05)
│   └── styles/
│       └── global.css
├── public/
│   └── favicon.ico
└── README.md
```

---

## ✅ Definition of Done

- [ ] All 8 sections implemented and visually polished
- [ ] GSAP ScrollTrigger animations fire correctly on scroll
- [ ] 3D coffee object animates in hero section
- [ ] Menu cards flip in 3D on hover
- [ ] Navbar transitions smoothly on scroll
- [ ] Site is fully responsive (mobile, tablet, desktop)
- [ ] `prefers-reduced-motion` respected
- [ ] No console errors in production build
- [ ] Page loads under 3 seconds
- [ ] All placeholder content is realistic and on-brand

---

*Built with ☕ — React + GSAP + CSS 3D Transforms*