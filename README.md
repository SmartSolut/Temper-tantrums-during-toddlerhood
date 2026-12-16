# Temper Tantrums During Toddlerhood — Parent Guide (website)

A static, responsive web app that presents the parent guide **"Temper Tantrums During Toddlerhood"** as an interactive digital guide for parents and caregivers of toddlers.

Prepared by **Abeer Alrwaili** — Nursing student educational project
Al-Zaytoonah University of Jordan — College of Nursing, Amman, Jordan

---

## Pages (bilingual: English + Arabic)

The site is available in two languages. English pages live in the site root (left-to-right);
the Arabic mirror lives in `ar/` with `<html lang="ar" dir="rtl">` (right-to-left).
A language button at the top of every page (inside the mobile menu on small screens)
switches between the two versions of the same page.

| English | Arabic (`ar/`) | Content |
|---------|----------------|---------|
| `index.html` | `ar/index.html` | Home: main message, quick facts, definition, guide cards |
| `understanding.html` | `ar/understanding.html` | Section 1 — Understanding Temper Tantrums (3 facts + triggers) |
| `respond.html` | `ar/respond.html` | Section 2 — How Parents Should Respond (interactive 5-step plan) |
| `prevention.html` | `ar/prevention.html` | Section 3 — Prevention Strategies + quick parent checklist |
| `help.html` | `ar/help.html` | Section 4 — When to Seek Help (red flags + quick self-check) |
| `about.html` | `ar/about.html` | About the guide, contents, APA references, credits |
| `404.html` | `ar/404.html` | Friendly "page not found" page (used automatically by GitHub Pages) |

## Folders

```
website/
├── index.html, *.html          English pages (LTR)
├── ar/*.html                   Arabic pages (RTL, same structure and assets via ../)
├── css/style.css               custom design system (palette, cards, stepper…) + RTL mirrors
├── js/main.js                  stepper, checklists, quick check, reveal, text size, back-to-top
│                               (interface messages switch to Arabic automatically on ar/ pages)
├── vendor/bootstrap/           Bootstrap 5.3.3 LTR + bootstrap.rtl.min.css (local copies)
├── vendor/bootstrap-icons/     Bootstrap Icons 1.11.3 (local copy)
└── assets/img/                 optimised WebP images + SVG icons + logo (shared by both languages)
```

No build step and no server code: pure HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Publish on GitHub Pages

1. Create a new **public** repository on GitHub, e.g. `temper-tantrum-guide`.
2. Upload **the contents of this `website` folder** to the repository root
   (so `index.html` sits at the top level, next to `css/`, `js/`, `assets/`, `vendor/`).
3. In the repository: **Settings → Pages**.
4. Under *Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, folder = **/ (root)** → **Save**.
5. After 1–2 minutes the site is live at:

   ```
   https://<your-github-username>.github.io/temper-tantrum-guide/
   ```

The `.nojekyll` file in this folder tells GitHub Pages to serve all files as-is.

## Features

- Bilingual English / Arabic with a language-switch button on every page: Arabic pages load Bootstrap RTL, mirror the layout (nav, cards, lists, arrows, pager, footer), use the Tajawal font, and keep reference lists in English (LTR)
- Fully responsive (mobile-first, Bootstrap 5 grid + collapse navbar)
- Calm, custom design: custom duotone SVG icons, soft shadows and rounded cards
- Expressive, content-linked motion: staged header entrances, heartbeat logo, light sheen on the main-message pill, scroll-reveal with staggered delays, a floating hero image, a reading-progress bar on every page, number/icon pops when cards appear, and per-step motion in the 5-step plan (breathing for "Stay calm", gentle sway for "Keep everyone safe", slow bob for "Wait nearby", warm glow for "Reconnect and praise"). The checklist card glows when all four boxes are ticked, the red-flag band and urgent result pulse, and the safety shield wobbles gently. All motion is switched off under `prefers-reduced-motion`
- Interactive 5-step calm plan with animated step dots (pulsing active ring), a progress bar that fills as you advance, and Previous/Next buttons
- Quick parent checklist with live counter
- "Quick check" self-test on the help page (amber = talk to a nurse/doctor, red = seek urgent help now) — runs only in the browser, nothing is saved or sent
- Text-size buttons (A− / A+) in the footer, remembered on the device
- Back-to-top button, skip-to-content link, alt text, keyboard-friendly controls
- Print styles included; works offline for everything except the optional Google Fonts (Nunito, Source Sans 3, Tajawal)

## Sources (APA 7th ed.)

1. American Academy of Pediatrics. (n.d.). *Temper tantrums*. HealthyChildren.org. https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/Pages/Temper-Tantrums.aspx
2. Centers for Disease Control and Prevention. (2024). *Positive parenting tips: Toddlers (1–2 years; 2–3 years)*. https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-1-2-years.html
3. Hockenberry, M. J., Wilson, D., & Rodgers, C. C. (2021). *Wong's essentials of pediatric nursing* (11th ed.). Elsevier.
4. Zero to Three. (n.d.). *Toddlers and challenging behavior: Why they do it and how to respond*. https://www.zerotothree.org/resource/toddlers-and-challenging-behavior-why-they-do-it-and-how-to-respond/

## Safety statement

This material does not replace medical advice. Seek urgent help in an emergency or if your child is injured, unresponsive, or in danger.
