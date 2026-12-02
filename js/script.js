/* ============================================
   FOOTER YEAR
   ============================================ */
const yearEl = document.querySelector("#year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
/* ============================================
   MOBILE NAV TOGGLE
   ============================================ */
const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.querySelector("#nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  /* Close menu when a nav link is clicked */
  navMenu.querySelectorAll(".nav__link").forEach(function (link) {
    link.addEventListener("click", function () {
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}
/* ============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================ */
const navLinks = document.querySelectorAll(".nav__link");
const sections = document.querySelectorAll("main section[id]");

if (navLinks.length && sections.length) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const activeId = entry.target.getAttribute("id");

          navLinks.forEach(function (link) {
            const isMatch = link.getAttribute("href") === "#" + activeId;
            link.classList.toggle("is-active", isMatch);
          });
        }
      });
    },
    {
      rootMargin: "-40% 0px -55% 0px",
    }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}