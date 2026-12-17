# Temper Tantrums During Toddlerhood — Parent Application

A static, responsive educational e-application for parents and caregivers of toddlers aged 1–3 years. It explains temper tantrums, a five-step calm response, prevention, and when to seek help.

Prepared by the **nursing student group** — College of Nursing, Al-Zaytoonah University of Jordan, Amman, Jordan.

The folder name `website` is only the project folder. The product itself is an application that opens in a browser on a phone or a computer.

---

## Pages (bilingual: English + Arabic)

English pages live in the application root. The Arabic pages live in `ar/` with `<html lang="ar" dir="rtl">`. A language button on every page opens the matching page in the other language.

| English | Arabic (`ar/`) | Content |
|---------|----------------|---------|
| `index.html` | `ar/index.html` | Home: audience, main message, definition, key points, clear action |
| `understanding.html` | `ar/understanding.html` | How a tantrum looks, developmental factors, three key points, triggers, duration, nursing guidance |
| `respond.html` | `ar/respond.html` | Interactive five-step plan and a checklist for the moment of a tantrum |
| `prevention.html` | `ar/prevention.html` | Prevention strategies, nursing guidance, and a daily prevention checklist |
| `help.html` | `ar/help.html` | Warning signs, urgent signs, where to ask for help, and a quick check |
| `about.html` | `ar/about.html` | Purpose, six pages, APA 7 references, privacy, and safety |
| `404.html` | `ar/404.html` | Page not found, with navigation, footer, and the safety statement |

## Folders

```
website/
├── index.html, *.html          English pages
├── ar/*.html                   Arabic pages
├── css/style.css               design system and right-to-left layout
├── js/main.js                  stepper, checklists, quick check, text size, back to top
├── vendor/bootstrap/           Bootstrap 5.3.3
├── vendor/bootstrap-icons/     Bootstrap Icons
├── vendor/fonts/               Nunito, Source Sans 3, Tajawal (self-hosted, work offline)
└── assets/img/                 images, icons, and the university logo
```

No build step and no server code: HTML, CSS, and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Bilingual English and Arabic, with a language button on every page
- Responsive layout for phone and computer
- Interactive five-step plan with Previous and Next
- Prevention checklist and response checklist, with a live counter
- Quick check on the help page; ticks stay in the browser and are not saved or sent
- Text-size buttons; the chosen size is saved on the device only
- References in APA 7th edition on the About page, linked from the other pages
- Safety statement on every page, including the page-not-found screen

## Sources (APA 7th ed.)

1. American Academy of Pediatrics. (n.d.). *Temper tantrums*. HealthyChildren.org. https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/Pages/Temper-Tantrums.aspx
2. Centers for Disease Control and Prevention. (2024a). *Positive parenting tips: Toddlers (1–2 years)*. https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-1-2-years.html
3. Centers for Disease Control and Prevention. (2024b). *Positive parenting tips: Toddlers (2–3 years)*. https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-2-3-years.html
4. Hockenberry, M. J., Wilson, D., & Rodgers, C. C. (2021). *Wong's essentials of pediatric nursing* (11th ed.). Elsevier.
5. Zero to Three. (n.d.). *Toddlers and challenging behavior: Why they do it and how to respond*. https://www.zerotothree.org/resource/toddlers-and-challenging-behavior-why-they-do-it-and-how-to-respond/

## Safety statement

This material does not replace medical advice. Seek urgent help in an emergency or if your child is injured, faints, is unresponsive, or is in danger.

In Saudi Arabia, the unified emergency number is 911.
