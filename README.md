# Royal Stitch — Tailor Shop Website

- **Student Name:** Muhammad Mubashir Jadoon
- **Roll Number:** `2603027`
- **Section:** A
- **Course:** CS-181 Application of ICT — Assignment 3
- **Website Topic:** Royal Stitch — Tailor Shop Website
- **Live Website (GitHub Pages):** `https://2603027-jadoon.github.io/cs181-website-2603027/`

Royal Stitch is a clean, responsive four-page website for a neighborhood tailoring studio offering custom suits, Shalwar Kameez stitching, and garment alterations. Customers can explore craftsmanship standards, search and filter live service pricing from JSON, and submit validated fitting appointment requests.

---

## Project Structure

```text
cs181-website-2603027/
│
├── index.html
├── about.html
├── gallery.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── data/
│   └── items.json
│
├── images/
│   ├── alterations.jpg
│   ├── custom-suit.jpg
│   ├── hero-atelier.jpg
│   ├── mens-tailoring.jpg
│   ├── shalwar-kameez.jpg
│   └── womens-tailoring.jpg
│
└── README.md
```

---

## Implemented Features & Lecture Week Mapping

| Feature | Implementation Detail | Lecture Week |
| :--- | :--- | :--- |
| Semantic HTML5 Multi-Page Structure | Four linked pages (`index.html`, `about.html`, `gallery.html`, `contact.html`) using `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`, one `<h1>` per page, lists, and `<table>` elements | Weeks 2–3 (HTML5 & Semantics) |
| Accessible Forms & Links | Five-field appointment form with `<label for="...">`, internal `#id` section jumps, and external link (`rel="noopener noreferrer"`) | Week 4 (HTML Forms & Navigation) |
| External CSS & Selectors | Single `css/style.css` using element, class, ID, grouping, descendant/child, attribute, pseudo-class, pseudo-element, and LVHA link selectors | Week 5 (CSS Selectors & Box Model) |
| Theme Tokens, Flexbox & CSS Grid | `:root` CSS variables, `body.dark` theme variables, sticky header with Flexbox navigation, CSS Grid service catalog, and Google Fonts (`Cormorant Garamond` + `Plus Jakarta Sans`) | Weeks 6–7 (Layouts, Flexbox & Grid) |
| Mobile-First Responsive Design | Base mobile styling tested down to `360px` without horizontal overflow, plus `640px` and `960px` breakpoints | Week 8 (Responsive Web Design) |
| Modern JavaScript & DOM/BOM | `const`/`let` only, strict equality (`===`), arrow functions, template literals, `classList.toggle()` mobile menu, `localStorage` dark mode, and BOM (`new Date().getFullYear()`, `window.location`) | Weeks 9–10 (JavaScript, DOM & BOM) |
| Async JSON Fetch, Filtering & Validation | `fetch('data/items.json')` inside `async/await` + `try/catch`, dynamic `createElement`/`textContent`/`append` card rendering, `filter()`/`map()` search & category filters, and `submit` form validation with `preventDefault()` | Weeks 11–12 (Events, JSON & Fetch API) |

---

## Screenshots


### Desktop View (`1440px`)
![Royal Stitch Desktop Screenshot](images/screenshot-desktop.png)

### Mobile View (`360px`)
![Royal Stitch Mobile Screenshot](images/screenshot-mobile.png)

---

## Browsers Tested

- Google Chrome (Desktop & DevTools `360px` mobile viewport)
- Microsoft Edge (Desktop)
- Mozilla Firefox (Desktop & Responsive Design Mode)

---

## Image & Reference Credits

- **Tailoring Studio Photography (`images/*.jpg`):** Custom editorial tailoring photography created for Royal Stitch and stored locally in `images/`.
- **Typography:** Google Fonts — `Cormorant Garamond` and `Plus Jakarta Sans`.
- **Fabric Care External Reference:** [The Woolmark Company](https://www.woolmark.com/).
- **Learning & Standards References:** MDN Web Docs (HTML5, CSS Grid/Flexbox, Fetch API) and W3C Markup Validation Service (`https://validator.w3.org/`).
- **Development Assistance:** Code architecture and documentation reviewed with AI coding assistance and customized for CS-181 Assignment 3 requirements.

---

