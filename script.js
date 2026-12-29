/* =========================================================
   VASU ASRITHA GUNDALA — PERSONAL PORTFOLIO JAVASCRIPT
   Features: Mobile Nav, Smooth Scroll, Active Link Tracking,
             Typing Effect, Scroll Reveal, Stat Counter,
             Contact Form Validation, Back-to-Top, Dynamic Year
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     1. Dynamic Copyright Year
     ------------------------------------------------------- */
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------
     2. Sticky Header & Back-to-Top Visibility on Scroll
     ------------------------------------------------------- */
  const siteHeader = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");

  function handleScrollUI() {
    const scrollY = window.scrollY;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }
  }

  window.addEventListener("scroll", handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------------------------------------------
     3. Mobile Navigation Menu Toggle
     ------------------------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove("active");
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when Escape key is pressed
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  /* -------------------------------------------------------
     4. Smooth Scrolling for Anchor Links
     ------------------------------------------------------- */
  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();
      closeMobileMenu();

      const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;
      const targetPosition =
        targetSection.getBoundingClientRect().top + window.scrollY - headerHeight + 2;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  /* -------------------------------------------------------
     5. Active Navigation Link Highlighting on Scroll
     ------------------------------------------------------- */
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + (siteHeader ? siteHeader.offsetHeight : 80) + 120;
    let currentSectionId = "home";

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentSectionId = section.getAttribute("id") || "home";
      }
    });

    // Ensure "Contact" highlights when scrolled to the bottom of the page
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
      currentSectionId = "contact";
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${currentSectionId}`;
      link.classList.toggle("active", isMatch);
    });
  }

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* -------------------------------------------------------
     6. Typing Animation for Professional Titles
     ------------------------------------------------------- */
  const typedTextElement = document.getElementById("typed-text");
  const roles = [
    "Python Programming",
    "Data Analysis",
    "AI & Data Science",
    "SQL & MySQL",
    "Software Development",
  ];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typedTextElement && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function runTypingEffect() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedTextElement.textContent = currentRole.slice(0, charIndex);
      } else {
        charIndex += 1;
        typedTextElement.textContent = currentRole.slice(0, charIndex);
      }

      let delay = isDeleting ? 48 : 88;

      if (!isDeleting && charIndex === currentRole.length) {
        delay = 1700; // Pause when full title is shown
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 360;
      }

      window.setTimeout(runTypingEffect, delay);
    }

    // Wait briefly before starting the loop so the first phrase is immediately readable
    window.setTimeout(runTypingEffect, 1600);
  }

  /* -------------------------------------------------------
     7. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------- */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------------------------------------------------------
     8. Smooth Counter Animation for CGPA Statistic
     ------------------------------------------------------- */
  const counterElements = document.querySelectorAll("[data-count-target]");

  function animateCounter(element) {
    const target = parseFloat(element.getAttribute("data-count-target") || "0");
    const decimals = parseInt(element.getAttribute("data-decimals") || "0", 10);
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = (target * eased).toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target.toFixed(decimals);
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counterElements.forEach((el) => counterObserver.observe(el));
  }

  /* -------------------------------------------------------
     9. Contact Form Validation & User Feedback
     ------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (value) => {
        if (!value) return "Please enter your name.";
        if (value.length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (value) => {
        if (!value) return "Please enter your email address.";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(value)) return "Please enter a valid email address.";
        return "";
      },
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subject-error"),
      validate: (value) => {
        if (!value) return "Please enter a subject.";
        if (value.length < 3) return "Subject must be at least 3 characters.";
        return "";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (value) => {
        if (!value) return "Please write a message.";
        if (value.length < 10) return "Message must be at least 10 characters.";
        return "";
      },
    },
  };

  function validateField(fieldKey) {
    const field = fields[fieldKey];
    if (!field || !field.input || !field.error) return true;

    const value = field.input.value.trim();
    const message = field.validate(value);
    const group = field.input.closest(".form-group");

    field.error.textContent = message;
    if (group) {
      group.classList.toggle("invalid", Boolean(message));
    }

    return !message;
  }

  // Clear inline errors as the user types
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (field.input) {
      field.input.addEventListener("input", () => validateField(key));
    }
  });

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const results = Object.keys(fields).map((key) => validateField(key));
      const allValid = results.every(Boolean);

      if (!allValid) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please fix the highlighted fields before submitting.";
        return;
      }

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();

      // Build a safe mailto link so visitors can send the message via their email app
      const mailtoBody = `Hi Vasu Asritha,\n\n${messageVal}\n\nFrom: ${nameVal}\nEmail: ${emailVal}`;
      const mailtoHref =
        `mailto:vasuasritha03@gmail.com?subject=${encodeURIComponent(subjectVal)}` +
        `&body=${encodeURIComponent(mailtoBody)}`;

      formStatus.className = "form-status success";
      formStatus.innerHTML = "";

      const textNode = document.createTextNode(
        `Thank you, ${nameVal}! Your message is validated and ready. Because this is a static portfolio, click here to send it via email: `
      );
      const emailLink = document.createElement("a");
      emailLink.href = mailtoHref;
      emailLink.textContent = "Open Email App";

      formStatus.appendChild(textNode);
      formStatus.appendChild(emailLink);

      contactForm.reset();
    });
  }
});
