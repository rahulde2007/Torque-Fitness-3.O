<h1 align="center">TORQUE FITNESS 3.0</h1>

<p align="center">
Official static website for **TORQUE FITNESS 3.0** — a modern, air-conditioned fitness centre located at Jugabani Sangha, Jadavpur, Kolkata. Built with pure semantic HTML5, CSS3, and vanilla JavaScript for fast loading, responsive layouts across mobile, tablet, and desktop, and zero-build static hosting.
</p>

<div align="center">

 [![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>
---

## About the Project

This repository contains the production web presence for **TORQUE FITNESS 3.0**, a modern fitness centre in Jadavpur, Kolkata equipped with Viva Fitness strength and cardio machines and staffed by experienced floor trainers across every shift.

The site presents six client-side routed views (`#home`, `#about`, `#services`, `#facilities`, `#membership`, and `#contact`) within a single static entry point (`index.html`), preserving browser history, direct hash URLs, and instant view switching without external frameworks or build tools.

---

## Website Features

- **Responsive Design**: Optimized across mobile (`320px–639px`), tablet (`640px–1023px`), and desktop (`1024px+`) breakpoints, using responsive `<picture>` / `srcset` WebP and JPEG assets.
- **Navigation & Mobile Menu**: Fixed navy header with a glowing desktop active-tab indicator, hash-based six-view routing (`hashchange` + Back/Forward support), and a compact right-aligned slide-in mobile navigation panel with synchronized hamburger/close SVG icons and `prefers-reduced-motion` support.
- **Hero Section & Testimonials**: Full-viewport Hero section featuring a one-time headline typing animation (`World-Class Fitness Experience Without Stretching Your Budget!`), `Explore` and `1-Day Free Trial` CTAs, three-column quick-info strip, and a 10-card horizontal Client Testimonials carousel with scroll-snap, arrow controls, and pagination dots.
- **About Section**: Welcome statement (`Welcome to Torque Fitness 3.0 – Your Fitness, Your Journey!`), muted looping gym tour video (`assets/Visit the gym.mp4`) with `IntersectionObserver` viewport control and accessible Play/Pause toggle, facility highlights, and all 11 gym differentiators.
- **Fitness Services**: Editorial Services Hero with quick-jump pillar buttons and five alternating service sections covering **Weight Training**, **Cardio**, **Personal Training**, **Strength & Conditioning**, and **Group Fitness**.
- **Gym Facilities & Gallery**: Five-image layered Equipment & Facility carousel with 4-second autoplay, Play/Pause toggle, pagination progress indicators, keyboard navigation, mouse drag, and touch swipe, paired with the **Why Choose** highlights.
- **Membership Plans**: Four membership tiers (**Monthly**, **3 Months**, **6 Months**, **Annual**) with direct WhatsApp enquiry CTAs.
- **₹99 Fitness Passport**: Dedicated showcase for the 3-session trial pass with fee adjustment details and WhatsApp booking CTA.
- **Contact Section & Enquiry Form**: Two-column Contact & Location layout with clickable Phone, WhatsApp, Email, Address, and Opening Hours details alongside a validated enquiry form (`Name`, `Email`, `Message`) using `mailto:` handoff and duplicate-submission protection.
- **Google Maps Integration**: Interactive Google Maps embed in the shared Footer pinpointing the Jadavpur gym location with native zoom and map-type controls.
- **Social Media Links**: Animated circular social icon buttons with hover tooltips for **Facebook**, **Instagram**, and **WhatsApp**.

---

## Technology Stack

- **HTML5**: Semantic landmarks, ARIA attributes, `<picture>` responsive images, and `LocalBusiness` / `ExerciseGym` JSON-LD structured data.
- **CSS3**: Custom design tokens (`:root` variables), Flexbox, CSS Grid, `@property` / `@layer` glowing nav indicator, responsive media queries, and `prefers-reduced-motion` rules.
- **Vanilla JavaScript**: Hash routing, typing animation, video & carousel controllers, `IntersectionObserver`, `requestAnimationFrame` scroll throttling, and form validation.
- **Fonts & Icons**: Google Fonts (`Barlow Condensed`, `Plus Jakarta Sans`) and Font Awesome `6.4.2` icons.
- **Media Optimization**: WebP + mobile-sized WebP image variants alongside JPEG/PNG fallbacks and fast-start H.264 MP4 video.

---

## Project Structure

```text
Torque Fitness 3.0/
├── assets/          # Gym photography, WebP/mobile variants, avatars, logo, and tour video
├── index.html       # Single-entry static HTML with 6 hash-routed views
├── style.css        # Complete design system, section styles, and responsive rules
├── script.js        # Vanilla JS routing, animations, carousel, video, and form logic
├── .gitignore       # Ignores OS and Vercel metadata files
└── README.md        # Project documentation
```

---

## Run Locally

No package installation or build step is required. Serve the project root with any static HTTP server, for example Python's built-in server:

```bash
python -m http.server 8000
```

Then open in your browser:

```text
http://localhost:8000/
```

---

## Business Information

- **Address**: Jugabani Sangha, 21 Narkel Bagan, 3rd Floor, Jadavpur, Kolkata - 700032
- **Phone**: `9831833396` / `9477806896`
- **WhatsApp**: `9831833396`
- **Email**: [Sanjibdatta2nov@gmail.com](mailto:Sanjibdatta2nov@gmail.com)
- **Opening Hours**: Monday–Saturday, 6:30 AM–10:30 PM; Sunday: Closed
- **Facebook**: https://www.facebook.com/torquefitness3.0
- **Instagram**: https://www.instagram.com/torquefitness3.0/

---

## Brand Information

- **Brand Name**: TORQUE FITNESS 3.0
- **Brand Colours**: Navy (`#061021` / `#0B1B35`), Orange (`#E84B12`), and White (`#FFFFFF`)
- **Established**: 2026

---

<p align="center">
  <strong>Powered by INAARA TECH LAB</strong><br />
  <em>Digital Solutions. Strategic Growth</em><br /><br />
  <strong>Created with ❤️ by RAHUL DE</strong>
</p>
