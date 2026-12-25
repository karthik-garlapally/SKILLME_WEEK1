# Personal Portfolio — Week 2 (Responsive Layout & Dynamic Projects)

A responsive, interactive personal portfolio built for the SkillMe Full Stack Web Development Internship (Week 2).

## Features
- **Mobile-First Responsive Layout**: Adapts cleanly from `375px` mobile screens to tablet (`768px`) and desktop (`1024px+`) without horizontal overflow.
- **Hamburger Mobile Navigation**: Accessible toggle button on mobile viewports that opens/closes the menu and auto-closes when selecting a section link or pressing `Escape`.
- **Dynamic Project Cards**: Projects are stored in a JavaScript array (`projects`) and rendered dynamically via `renderProjects()`.
- **Category Filtering**: Interactive filter buttons (`All`, `HTML/CSS`, `JavaScript`) powered by `filterProjects()` and `setActiveFilter()`.
- **Semantic HTML5 & CSS Variables**: Preserves Week 1's clean semantic structure and `:root` design tokens.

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

## Viewing Locally
Open `index.html` directly in any modern browser (Chrome, Edge, or Firefox).
