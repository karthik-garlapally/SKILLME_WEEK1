# Personal Portfolio — Week 3 (Live GitHub Repos & Dark Mode)

A responsive, interactive personal portfolio built for the SkillMe Full Stack Web Development Internship (Week 3).

## Features
- **Live GitHub Repositories**: Fetches public repositories from the GitHub REST API (`https://api.github.com/users/karthik-garlapally/repos`) using `fetch` and `async/await`, sorted by stars and last updated date.
- **Loading & Error States**: Displays a `Loading...` status while fetching and a friendly error banner if the request fails.
- **Language Filter (Stretch Goal)**: Dynamically populates a language dropdown from the fetched repositories.
- **Dark Mode with Persistence**: Theme toggle button swaps `.dark` on `<body>` to override `:root` CSS variables and persists the user's choice (`dark` / `light`) in `localStorage`.
- **Responsive Layout & Dynamic Projects**: Mobile-first design with hamburger menu and filterable featured project cards.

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
