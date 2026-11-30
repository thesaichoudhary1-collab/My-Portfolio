// ===== Diksha Chaudhary Portfolio - script.js =====

// 1. Typing effect in hero section
const roles = ["BCA Student", "Aspiring Frontend Developer", "Creative Presentation Designer"];
const typedEl = document.getElementById("typed");
let r = 0, c = 0, deleting = false;

function type() {
  const word = roles[r];
  typedEl.textContent = deleting ? word.slice(0, c--) : word.slice(0, c++);
  let delay = deleting ? 45 : 90;

  if (!deleting && c > word.length) {
    deleting = true;
    delay = 1400;               // word poora likhne ke baad thoda ruko
  } else if (deleting && c < 0) {
    deleting = false;
    r = (r + 1) % roles.length; // agla word
    c = 0;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

// 2. Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 3. Active nav link while scrolling
const sections = document.querySelectorAll("section[id], header[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach((l) => {
    l.classList.toggle("active", l.getAttribute("href") === "#" + current);
  });
});

// 4. Mobile menu: link click karne par menu band ho jaye
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// 5. Footer year
document.getElementById("year").textContent = new Date().getFullYear();