/* ==================================================
   JAINIL PARMAR — PORTFOLIO JAVASCRIPT
   Compatible with current index.html
================================================== */


/* ---------- MOBILE NAVIGATION ---------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  // Toggle mobile navigation
  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });


  // Close navigation after clicking a link
  navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
      );

    });

  });


  // Close navigation with Escape key
  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      navLinks.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
      );

    }

  });


  // Close mobile navigation when returning to desktop
  window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {

      navLinks.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
      );

    }

  });

}


/* ---------- AUTOMATIC COPYRIGHT YEAR ---------- */

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* ---------- SCROLL REVEAL ANIMATION ---------- */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(

    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }

  );


  revealElements.forEach((element) => {

    revealObserver.observe(element);

  });

} else {

  // Fallback for browsers without IntersectionObserver

  revealElements.forEach((element) => {

    element.classList.add("visible");

  });

}


/* ---------- CURRENT YEAR AND NAVIGATION READY ---------- */

document.documentElement.classList.add("js-ready");
