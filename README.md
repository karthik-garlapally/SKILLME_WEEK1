# Personal Portfolio — Karthik Garlapally

A responsive, accessible, and interactive developer portfolio built across Weeks 1–4 of the **SkillMe Full Stack Web Development Internship**.

## Live Site
- **GitHub Pages:** https://karthik-garlapally.github.io/SKILLME_WEEK1/

## Features
- **Semantic HTML5 & CSS Variables**: Clean document structure (`header`, `nav`, `main`, `section`, `article`, `footer`) with reusable `:root` theme tokens.
- **Mobile-First Responsive Design**: Adapts smoothly from `375px` mobile screens to tablet (`768px`) and desktop (`1024px+`) with a hamburger menu on mobile.
- **Dynamic Project Cards & Category Filters**: Projects are rendered from a JavaScript data array with `All`, `HTML/CSS`, and `JavaScript` filter buttons.
- **Live GitHub Repositories**: Fetches public repositories from the GitHub REST API using `fetch` and `async/await`, sorted by stars and updated date, with loading/error states and a language filter dropdown.
- **Dark Mode with Persistence**: Theme toggle swaps `body.dark` CSS variables and saves the visitor's preference in `localStorage`.
- **Validated & Accessible Contact Form**: Client-side validation for Name, Email, and Message (minimum 20 characters) with `aria-live="polite"` error/success announcements, `skip-to-content` link, and high-contrast `:focus-visible` outlines.

## What I Learned
- Structuring accessible web pages with semantic tags, proper `<label>` associations, `aria-live` regions, and keyboard-first navigation.
- Writing client-side form validation with `event.preventDefault()` and inline error feedback without losing user input.
- Fetching real API data asynchronously with `fetch`, handling loading/error states, and persisting preferences with `localStorage`.
- Auditing accessibility, contrast, and SEO with Chrome DevTools Lighthouse and deploying a static site via GitHub Pages.

## Screenshot
![Portfolio Preview](images/profile.jpg)

> *Tip: After taking a full-page screenshot of your live site, save it as `images/screenshot.png` and update the image link above.*

## Project Structure
```text
.
├── index.html
├── style.css
├── script.js
├── images/
│   └── profile.jpg
└── README.md
```
