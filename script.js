/* =========================================================
   MATIMU MABUNDA PORTFOLIO
   Navigation / Form / Footer
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     MOBILE NAVIGATION
  ========================================================= */

  const hamburger = document.getElementById("hamburger");
  const navbarLinks = document.getElementById("navbar-links");

  const navLinks = document.querySelectorAll(
    ".navbar-links a"
  );

  // Check that the menu elements exist
  if (hamburger && navbarLinks) {

    function openMenu() {
      hamburger.classList.add("active");
      navbarLinks.classList.add("active");

      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", "Close navigation menu");
    }

    function closeMenu() {
      hamburger.classList.remove("active");
      navbarLinks.classList.remove("active");

      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open navigation menu");
    }

    function toggleMenu() {
      const menuIsOpen = navbarLinks.classList.contains("active");

      if (menuIsOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    // Hamburger click
    hamburger.addEventListener("click", toggleMenu);

    // Close when clicking a navigation link
    navLinks.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside the menu
    document.addEventListener("click", event => {

      const clickedMenu = navbarLinks.contains(event.target);
      const clickedButton = hamburger.contains(event.target);

      if (!clickedMenu && !clickedButton) {
        closeMenu();
      }

    });

    // Close using the Escape key
    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    // Close menu when resizing to desktop
    window.addEventListener("resize", () => {

      if (window.innerWidth > 768) {
        closeMenu();
      }

    });

  }


  /* =========================================================
     ACTIVE NAVIGATION
  ========================================================= */

  // Works whether sections are inside <main> or directly in <body>
  const sections = document.querySelectorAll("section[id]");

  const sectionNavLinks = document.querySelectorAll(
    ".navbar-links a[href^='#']"
  );

  function updateActiveNavigation() {

    let currentSection = "";

    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {

      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionBottom
      ) {
        currentSection = section.id;
      }

    });

    sectionNavLinks.forEach(link => {

      const target = link.getAttribute("href");

      const isActive = target === `#${currentSection}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
  );

  updateActiveNavigation();


  /* =========================================================
     CONTACT FORM
  ========================================================= */

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", async event => {

      event.preventDefault();

      const name = document.getElementById("name")?.value.trim();
      const email = document.getElementById("email")?.value.trim();
      const message = document.getElementById("message")?.value.trim();
      const status = document.getElementById("formStatus");

      if (!status) return;

      // Required fields
      if (!name || !email || !message) {

        status.textContent =
          "Please complete all fields before sending.";

        status.style.color = "#b33a32";

        return;
      }

      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {

        status.textContent =
          "Please enter a valid email address.";

        status.style.color = "#b33a32";

        return;
      }

      status.textContent = "Sending your message...";
      status.style.color = "#656970";

      /*
        Replace YOUR_ENDPOINT with your real Formspree endpoint.

        Example:
        https://formspree.io/f/xxxxxxxx
      */

      const formEndpoint =
        "https://formspree.io/f/YOUR_ENDPOINT";

      try {

        const response = await fetch(formEndpoint, {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },

          body: JSON.stringify({
            name: name,
            email: email,
            message: message
          })

        });

        if (!response.ok) {
          throw new Error("Message could not be sent.");
        }

        status.textContent =
          "Thank you. Your message has been sent successfully.";

        status.style.color = "#218838";

        contactForm.reset();

      } catch (error) {

        status.textContent =
          "Unable to send your message. Please email me directly at mabundamatimu11@gmail.com.";

        status.style.color = "#b33a32";

      }

    });

  }


  /* =========================================================
     AUTOMATIC FOOTER YEAR
  ========================================================= */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});