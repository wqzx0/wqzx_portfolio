/**
 * WQZX0 · portfolio
 * Data-driven rendering for projects & contact links.
 */

/* -------------------- data -------------------- */
const projects = [
    {
        title: "ZeroSentinel",
        year: "2026",
        description:
            "A lightweight security middleware designed to detect, prevent, and block sensitive data leaks in web applications in real time.",
        tags: ["python", "security"],
    },
    {
        title: "NetScope",
        year: "2026",
        description:
            "A compact command-line toolkit for network diagnostics and defensive security checks.",
        tags: ["python", "network"],
    },
    {
        title: "certwatch",
        year: "2026",
        description:
            "TLS certificate expiration checker. School Purpose Only.",
        tags: ["go", "tls"],
    },
    {
        title: "secretcheck",
        year: "2026",
        description:
            "Local source-code scanner for accidentally committed API-key-like patterns. School Purpose Only.",
        tags: ["python", "scanner"],
    },
    {
        title: "tracebit",
        year: "2026",
        description:
            "File integrity monitor using SHA-256 baselines. School Purpose Only.",
        tags: ["python", "integrity"],
    },
];

const contactLinks = [
    { label: "github",     url: "https://github.com/wqzx0" },
    { label: "linktree",   url: "https://linktr.ee/wqzx0" },
    { label: "dev.to",     url: "https://dev.to/wqzx0" },
    { label: "tryhackme",  url: "https://tryhackme.com/p/wqzx0" },
];

/* -------------------- helpers -------------------- */
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

/* -------------------- renderers -------------------- */
function renderProjects() {
    const grid = document.getElementById("projectGrid");
    if (!grid) return;

    const fragment = document.createDocumentFragment();

    projects.forEach((project) => {
        const card = el("article", "glass-panel project-item");

        // title row
        const titleRow = el("div", "project-title");
        titleRow.appendChild(el("span", null, project.title));
        titleRow.appendChild(el("span", "project-year", project.year));

        // description
        const desc = el("div", "project-desc", project.description);

        // tags row
        const tagsRow = el("div", "project-tags");
        project.tags.forEach((tag) => {
            tagsRow.appendChild(el("span", null, tag));
        });

        card.append(titleRow, desc, tagsRow);
        fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
}

function renderContact() {
    const panel = document.getElementById("contactPanel");
    if (!panel) return;

    const fragment = document.createDocumentFragment();

    contactLinks.forEach(({ label, url }) => {
        const link = el("a", null, label);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";
        link.setAttribute("aria-label", label);
        fragment.appendChild(link);
    });

    panel.replaceChildren(fragment);
}

/* -------------------- init -------------------- */
document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    renderContact();
});