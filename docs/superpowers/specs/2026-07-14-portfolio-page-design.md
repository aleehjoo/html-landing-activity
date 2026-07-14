# Portfolio Web Page — Design

**Date:** 2026-07-14
**Owner:** Alejandro Umila
**Purpose:** School project — a simple, responsive portfolio page using HTML, CSS, JavaScript, and Bootstrap 5. Zipped and handed to the professor, so it must work fully offline.

## File structure
```
HTML-Landing/
├─ index.html          # navbar, hero, portfolio, contact form, 3 modals, footer
├─ css/style.css       # custom styles layered on Bootstrap
├─ js/script.js        # form-submit alert + title-click background change
└─ images/             # local SVG placeholders (offline-safe)
   ├─ project1.svg     # Landing page
   ├─ project2.svg     # Landing page
   └─ project3.svg     # To-do / task app
```
Bootstrap 5 loaded via CDN link + bundle JS (standard for coursework).

## Sections
1. **Navbar** — Bootstrap responsive navbar, hamburger collapse on mobile, links to Home / Portfolio / Contact.
2. **Hero** — intro banner: "Hi, I'm Alejandro Umila — Web Developer".
3. **Portfolio** — Bootstrap grid, 3 cards. Each card: image, title, description, "View Details" button opening its OWN modal with distinct extended details.
4. **Contact form** — Bootstrap form: name, email, message, submit.
5. **Footer** — copyright line.

## Required JavaScript features
- **Form submit** → `preventDefault()` + `alert()` confirming the message was sent.
- **Click a project title** → cycles the portfolio section's background color through a small palette.

## Custom CSS
Card hover lift + shadow, section spacing, smooth scrolling, styled hero. Polished but understated.

## Success criteria
- Responsive at mobile / tablet / desktop widths.
- All 3 modals show separate content.
- Both JS features work.
- Opens correctly from an extracted zip with no internet (SVG images local).
