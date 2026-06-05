// Navbar scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// Parallax effects
const heroBg = document.getElementById("heroBg");
const bannerBg = document.getElementById("bannerBg");
window.addEventListener("scroll", () => {
  const sy = window.scrollY;
  if (heroBg) heroBg.style.transform = `translateY(${sy * 0.35}px)`;
  if (bannerBg) {
    const bannerEl = bannerBg.parentElement;
    const rect = bannerEl.getBoundingClientRect();
    const offset = window.innerHeight / 2 - rect.top - rect.height / 2;
    bannerBg.style.transform = `translateY(${offset * 0.25}px)`;
  }
});

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const mobileClose = document.getElementById("mobileClose");
hamburger.addEventListener("click", () => mobileMenu.classList.add("open"));
mobileClose.addEventListener("click", () =>
  mobileMenu.classList.remove("open"),
);
function closeMobile() {
  mobileMenu.classList.remove("open");
}

// Form submit
function handleSubmit(e) {
  e.preventDefault();
  const successEl = document.getElementById("formSuccess");
  successEl.style.display = "block";
  e.target.querySelector('button[type="submit"]').textContent =
    "Enquiry Sent ✦";
  e.target.querySelector('button[type="submit"]').disabled = true;
}

// Fade-in on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 },
);

document
  .querySelectorAll(".dest-card, .pkg-card, .testi-card, .stat")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
