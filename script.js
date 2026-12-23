// INKED CIRCUS TATTOO EXPOS 2027
// Main website JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("#navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("open");
    });

    // Close menu after selecting a link
    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
      });
    });
  }


  // Smooth scrolling
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {

      const targetId = this.getAttribute("href");

      if (targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });


  // Application buttons
  const formButtons = document.querySelectorAll(".form-button");

  formButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

      const formLink = button.getAttribute("data-form");

      // If a Google Form has been added
      if (formLink && formLink !== "#") {
        window.open(formLink, "_blank");
        return;
      }

      // Temporary message until the real Google Form is added
      event.preventDefault();

      alert(
        "Applications are opening soon. The Google Form link will be added here."
      );
    });

  });


  // Current year
  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });


  // FAQ accordion
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

      const answer = this.nextElementSibling;

      if (!answer) {
        return;
      }

      const isOpen = answer.classList.contains("active");

      // Close all answers
      document.querySelectorAll(".faq-answer").forEach(function (item) {
        item.classList.remove("active");
      });

      // Open selected answer
      if (!isOpen) {
        answer.classList.add("active");
      }

    });

  });


  // Fade-in animation when sections appear
  const animatedElements = document.querySelectorAll(
    ".tour-card, .artist-card, .vendor-card, .sponsor-card, .gallery-item"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.15
      }
    );

    animatedElements.forEach(function (element) {
      observer.observe(element);
    });

  } else {

    animatedElements.forEach(function (element) {
      element.classList.add("visible");
    });

  }


  // Highlight navigation link while scrolling
  const sections = document.querySelectorAll("section[id]");
  const navigationLinks = document.querySelectorAll("#navMenu a");

  window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }

    });

    navigationLinks.forEach(function (link) {

      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + currentSection) {
        link.classList.add("active");
      }

    });

  });


});
