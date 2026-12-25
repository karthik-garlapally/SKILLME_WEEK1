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

/**
 * Render an array of project objects into the projects container.
 * Clears existing cards first to avoid duplicates.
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
 * Filter projects by category and render matching cards.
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

renderProjects(projects);
