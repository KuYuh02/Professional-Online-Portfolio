// ======== EDIT YOUR CONTENT HERE ========
const education = [
  { title: "Bachelor of Science in Computer Science", school: "UC Riverside", dates: "Graduated June 2025", bullets: [] }
];

const experience = [
  {
    title: "Information Technology Support Specialist",
    org: "Zeiss \u2014 Dublin, CA",
    dates: "June 2026 \u2014 Present",
    bullets: [
      "Provided technical support by troubleshooting hardware, software, and network issues to ensure smooth daily operations.",
      "Assisted with system setup, software installation, user account management, and device maintenance.",
      "Resolved technical problems efficiently while delivering strong customer service and maintaining system reliability."
    ]
  }
];

const projects = [
  {
    title: "Photography Social Media App",
    dates: "July 2025 \u2014 Present",
    bullets: [
      "Developed fully functional website in a team of 3 with features including: the homepage with photo grid and navigation, upload page with title description and tags, profile page with user login user info, gallery, edit/delete posts, and search and discovery bar.",
      "Gained experience with Front and Back end development using primarily HTML, CSS, and Javascript with MongoDB as our database."
    ],
    tags: ["HTML", "CSS", "JavaScript", "MongoDB", "Team Project"]
  },
  {
    title: "Chess Game",
    dates: "September 2023 \u2014 January 2024",
    bullets: [
      "Developed a fully functional chess game in a team of four, playable on a local console, with correct game logic, input validation, and user profile creation.",
      "Delivered a user-friendly and reliable game experience, ensuring accurate gameplay and a personalized user environment.",
      "Advanced proficiency in GitHub, handling pull/push requests, conducting unit testing, resolving merge conflicts, and collaborating effectively within a team setting."
    ],
    tags: ["C++", "GitHub", "Team Project", "Unit Testing"]
  },
  {
    title: "Basic Number Converter",
    dates: "January 2023 \u2014 June 2023",
    bullets: [
      "Developed a number converter program that converts to and from binary, decimal, and hexadecimal numbers.",
      "Enhanced the accuracy and efficiency of numerical conversions, making it easier for users to work with different number systems."
      // TODO: add any further bullets from your Replit page
    ],
    tags: [] // TODO: add tags from your Replit page
  }
];

const certifications = [
  { name: "Claude Code in Action", issuer: "Anthropic", dates: "July 2026", inProgress: false },
  { name: "CompTIA Security+", issuer: "CompTIA", dates: "July 2026 \u2014 Present", inProgress: true }
];

const skills = {
  "Languages": ["C++", "Python", "HTML", "CSS", "JavaScript", "React", "TypeScript"],
  "Operating Systems": ["Windows", "macOS", "Linux"],
  "Tools & Platforms": ["Git", "GitHub", "Replit", "MongoDB"]
};

const contacts = [
  { label: "Email", value: "mangelodeguzman20@gmail.com", copy: true, icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>' },
  { label: "Phone", value: "(925) 732-2211", copy: true, icon: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>' },
  { label: "Location", value: "Pleasanton, CA", copy: false, icon: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>' }
];

// ======== RENDERING (you rarely need to edit below) ========
const svg = (inner, size = 20) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const chips = tags => tags.length ? `<ul class="chips">${tags.map(t => `<li>${t}</li>`).join("")}</ul>` : "";
const bullets = b => b.length ? `<ul>${b.map(x => `<li>${x}</li>`).join("")}</ul>` : "";

document.getElementById("education-list").innerHTML = education.map(e => `
  <article class="entry">
    <div class="entry-head"><h3>${e.title}</h3><span class="dates">${e.dates}</span></div>
    <p class="org">${e.school}</p>${bullets(e.bullets)}
  </article>`).join("");

document.getElementById("experience-list").innerHTML = experience.map(e => `
  <article class="entry">
    <div class="entry-head"><h3>${e.title}</h3><span class="dates">${e.dates}</span></div>
    <p class="org">${e.org}</p>${bullets(e.bullets)}
  </article>`).join("");

document.getElementById("project-list").innerHTML = projects.map(p => `
  <article class="entry">
    <div class="entry-head"><h3>${p.title}</h3><span class="dates">${p.dates}</span></div>
    ${bullets(p.bullets)}${chips(p.tags)}
  </article>`).join("");

document.getElementById("cert-list").innerHTML = certifications.map(c => `
  <article class="cert">
    <div class="cert-top">
      ${svg(c.inProgress ? '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' : '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>')}
      <h3>${c.name}</h3>${c.inProgress ? '<span class="badge">In Progress</span>' : ""}
    </div>
    <div class="cert-bottom"><strong>${c.issuer}</strong><span>${c.dates}</span></div>
  </article>`).join("");

document.getElementById("skill-list").innerHTML = Object.entries(skills).map(([group, items]) => `
  <div><h3 class="label">${group}</h3>${chips(items)}</div>`).join("");

document.getElementById("contact-list").innerHTML = contacts.map(c => `
  <li>
    <span class="contact-icon">${svg(c.icon)}</span>
    <span class="contact-text"><small>${c.label}</small><span>${c.value}</span></span>
    ${c.copy ? `<button class="icon-btn copy" type="button" data-copy="${c.value}" aria-label="Copy ${c.label.toLowerCase()}">${svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>')}</button>` : ""}
  </li>`).join("");

document.querySelectorAll(".copy").forEach(btn => btn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    const old = btn.getAttribute("aria-label");
    btn.setAttribute("aria-label", "Copied");
    btn.style.opacity = ".5";
    setTimeout(() => { btn.setAttribute("aria-label", old); btn.style.opacity = ""; }, 1200);
  } catch (e) { /* clipboard unavailable */ }
}));

document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle: dark by default, remembers choice
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
if (saved) root.dataset.theme = saved;
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});
