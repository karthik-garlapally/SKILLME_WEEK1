const GITHUB_USERNAME = "karthik-garlapally";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;
const THEME_STORAGE_KEY = "portfolio-theme";

const projects = [
  {
    title: "DevStudio Portfolio",
    description:
      "A semantic, mobile-first personal portfolio built from scratch with HTML5, CSS3, and dynamic JavaScript filtering.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://github.com/karthik-garlapally/SKILLME_WEEK1"
  },
  {
    title: "Responsive Landing Layout",
    description:
      "A clean multi-section landing page using CSS Grid, Flexbox, and custom properties for consistent typography.",
    tags: ["HTML/CSS"],
    link: "https://github.com/karthik-garlapally"
  },
  {
    title: "TaskFlow Tracker",
    description:
      "An interactive weekly task and milestone board built with vanilla JavaScript DOM manipulation.",
    tags: ["JavaScript"],
    link: "https://github.com/karthik-garlapally"
  },
  {
    title: "Interactive UI Components",
    description:
      "Accessible accordion, modal, and filterable card gallery built without external frameworks.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://github.com/karthik-garlapally"
  }
];

const projectsContainer = document.getElementById("projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("primary-nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const themeToggle = document.getElementById("theme-toggle");
const reposContainer = document.getElementById("repos-container");
const reposStatus = document.getElementById("repos-status");
const languageFilter = document.getElementById("language-filter");
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const messageInput = document.getElementById("contact-message");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const formStatus = document.getElementById("form-status");

let allRepos = [];

/**
 * Apply dark or light theme to document body and sync toggle button UI.
 */
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  }
}

/**
 * Load saved theme preference from localStorage on page load.
 */
function loadSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    }
  } catch {
    applyTheme("light");
  }
}

/**
 * Toggle between dark and light themes and persist choice in localStorage.
 */
function toggleTheme() {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

/**
 * Render an array of project objects into the projects container.
 */
function renderProjects(projectList) {
  if (!projectsContainer) return;

  projectsContainer.innerHTML = "";

  if (projectList.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No projects found for this category.";
    projectsContainer.appendChild(emptyMessage);
    return;
  }

  projectList.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const content = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tagList = document.createElement("ul");
    tagList.className = "tag-list";
    project.tags.forEach((tag) => {
      const tagItem = document.createElement("li");
      tagItem.className = "tag-badge";
      tagItem.textContent = tag;
      tagList.appendChild(tagItem);
    });

    content.appendChild(title);
    content.appendChild(description);

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Project →";

    card.appendChild(content);
    card.appendChild(tagList);
    card.appendChild(link);
    projectsContainer.appendChild(card);
  });
}

/**
 * Filter featured projects by category and render matching cards.
 */
function filterProjects(category) {
  if (category === "All") {
    renderProjects(projects);
    return;
  }

  const filtered = projects.filter((project) =>
    project.tags.includes(category)
  );
  renderProjects(filtered);
}

/**
 * Highlight the active filter button and update aria-pressed state.
 */
function setActiveFilter(activeButton) {
  filterButtons.forEach((button) => {
    const isActive = button === activeButton;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

/**
 * Render GitHub repository cards into the repos container.
 */
function renderRepos(repoList) {
  if (!reposContainer) return;

  reposContainer.innerHTML = "";

  if (repoList.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No repositories match the selected language.";
    reposContainer.appendChild(emptyMessage);
    return;
  }

  repoList.forEach((repo) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const content = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = repo.name;

    const description = document.createElement("p");
    description.textContent = repo.description || "No description yet";

    content.appendChild(title);
    content.appendChild(description);

    const meta = document.createElement("div");
    meta.className = "repo-meta";

    const language = document.createElement("span");
    language.className = "tag-badge";
    language.textContent = repo.language || "Other";

    const stars = document.createElement("span");
    stars.className = "repo-stars";
    stars.textContent = `★ ${repo.stargazers_count}`;

    meta.appendChild(language);
    meta.appendChild(stars);

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Repo →";

    card.appendChild(content);
    card.appendChild(meta);
    card.appendChild(link);
    reposContainer.appendChild(card);
  });
}

/**
 * Populate the language filter dropdown from unique repo languages.
 */
function populateLanguageFilter(repos) {
  if (!languageFilter) return;

  const languages = Array.from(
    new Set(repos.map((repo) => repo.language).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  languageFilter.innerHTML = "";
  const allOption = document.createElement("option");
  allOption.value = "All";
  allOption.textContent = "All Languages";
  languageFilter.appendChild(allOption);

  languages.forEach((lang) => {
    const option = document.createElement("option");
    option.value = lang;
    option.textContent = lang;
    languageFilter.appendChild(option);
  });

  languageFilter.disabled = false;
}

/**
 * Fetch public GitHub repositories with loading and error handling.
 */
async function loadRepos() {
  if (reposStatus) {
    reposStatus.textContent = "Loading...";
    reposStatus.classList.remove("error");
    reposStatus.hidden = false;
  }

  try {
    const response = await fetch(GITHUB_REPOS_URL);
    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }

    const data = await response.json();
    allRepos = data.sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        new Date(b.updated_at) - new Date(a.updated_at)
    );

    if (reposStatus) {
      reposStatus.textContent = "";
      reposStatus.hidden = true;
    }

    populateLanguageFilter(allRepos);
    renderRepos(allRepos);
  } catch (error) {
    if (reposStatus) {
      reposStatus.textContent =
        "Unable to load GitHub repositories right now. Please try again later.";
      reposStatus.classList.add("error");
      reposStatus.hidden = false;
    }
    if (reposContainer) {
      reposContainer.innerHTML = "";
    }
    console.error("Failed to fetch GitHub repos:", error);
  }
}

/**
 * Toggle the mobile navigation menu open or closed.
 */
function toggleMenu(forceClose = false) {
  if (!menuToggle || !navLinks) return;

  const shouldOpen = forceClose ? false : !navLinks.classList.contains("open");
  navLinks.classList.toggle("open", shouldOpen);
  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => toggleMenu());
}

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}

if (languageFilter) {
  languageFilter.addEventListener("change", (event) => {
    const selected = event.target.value;
    if (selected === "All") {
      renderRepos(allRepos);
      return;
    }
    renderRepos(allRepos.filter((repo) => repo.language === selected));
  });
}

navItems.forEach((link) => {
  link.addEventListener("click", () => toggleMenu(true));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    toggleMenu(true);
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category || "All";
    setActiveFilter(button);
    filterProjects(category);
  });
});

/**
 * Set or clear a validation error message for a form field.
 */
function setFieldError(input, errorEl, message) {
  if (!input || !errorEl) return;

  errorEl.textContent = message;
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

/**
 * Validate contact form fields and show specific inline errors.
 */
function handleContactSubmit(event) {
  event.preventDefault();
  if (!contactForm || !nameInput || !emailInput || !messageInput) return;

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let firstInvalidField = null;

  if (!nameValue) {
    setFieldError(nameInput, nameError, "Please enter your name.");
    firstInvalidField = firstInvalidField || nameInput;
  } else {
    setFieldError(nameInput, nameError, "");
  }

  if (!emailValue) {
    setFieldError(emailInput, emailError, "Please enter your email address.");
    firstInvalidField = firstInvalidField || emailInput;
  } else if (!emailPattern.test(emailValue)) {
    setFieldError(
      emailInput,
      emailError,
      "Please enter a valid email address (e.g., name@example.com)."
    );
    firstInvalidField = firstInvalidField || emailInput;
  } else {
    setFieldError(emailInput, emailError, "");
  }

  if (messageValue.length < 20) {
    setFieldError(
      messageInput,
      messageError,
      `Message must be at least 20 characters (currently ${messageValue.length}).`
    );
    firstInvalidField = firstInvalidField || messageInput;
  } else {
    setFieldError(messageInput, messageError, "");
  }

  if (firstInvalidField) {
    if (formStatus) {
      formStatus.textContent = "Please fix the highlighted fields above.";
      formStatus.className = "form-status error";
    }
    firstInvalidField.focus();
    return;
  }

  if (formStatus) {
    formStatus.textContent = `Thank you, ${nameValue}! Your message has been received.`;
    formStatus.className = "form-status success";
  }
  contactForm.reset();
}

if (contactForm) {
  contactForm.addEventListener("submit", handleContactSubmit);

  [
    [nameInput, nameError],
    [emailInput, emailError],
    [messageInput, messageError]
  ].forEach(([input, errorEl]) => {
    if (!input) return;
    input.addEventListener("input", () => {
      setFieldError(input, errorEl, "");
      if (formStatus) {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }
    });
  });
}

loadSavedTheme();
renderProjects(projects);
loadRepos();
