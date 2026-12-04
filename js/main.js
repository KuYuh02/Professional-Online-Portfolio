// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Copy-to-clipboard buttons (email, phone)
document.querySelectorAll(".copy").forEach(btn => btn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    const old = btn.getAttribute("aria-label");
    btn.setAttribute("aria-label", "Copied");
    btn.style.opacity = ".5";
    setTimeout(() => { btn.setAttribute("aria-label", old); btn.style.opacity = ""; }, 1200);
  } catch (e) { /* clipboard unavailable */ }
}));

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
