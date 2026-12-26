// Navbar Fixed
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 0) {
        header.classList.add("navbar-fixed");
    } else {
        header.classList.remove("navbar-fixed");
    }
});

// Hamburger Menu
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("hamburger-active");
    navMenu.classList.toggle("hidden");
});

// Close mobile menu when clicking a link
document.querySelectorAll("#nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("hamburger-active");
        navMenu.classList.add("hidden");
    });
});

// Dark Mode Toggle
const darkToggle = document.querySelector("#dark-toggle");
const html = document.documentElement;

darkToggle.addEventListener("click", function () {
    html.classList.toggle("dark");
    if (html.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));
