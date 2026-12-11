
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);

revealElements.forEach(element => {
  observer.observe(element);
});


// NAVIGATION SCROLL EFFECT

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 30) {
    header.style.background = "rgba(8,13,12,0.96)";
  } else {
    header.style.background = "rgba(8,13,12,0.86)";
  }

});




// CURRENT YEAR

const footerText = document.querySelector("footer p");

footerText.textContent =
  `© ${new Date().getFullYear()} David Olise. Designed & developed by me.`;

