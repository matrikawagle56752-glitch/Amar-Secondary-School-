document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const langButtons = document.querySelectorAll(".lang-btn");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  const MESSAGES = {
    en: {
      missing: "Please fill in your name, email, and message.",
      invalidEmail: "Please enter a valid email address.",
      success: "Thank you! Your message has been prepared. Opening your email client to send it to amarsecondaryschool19@gmail.com."
    },
    ne: {
      missing: "कृपया आफ्नो नाम, इमेल र सन्देश लेख्नुहोस्।",
      invalidEmail: "कृपया मान्य इमेल ठेगाना लेख्नुहोस्।",
      success: "धन्यवाद! तपाईंको सन्देश तयार भएको छ। amarsecondaryschool19@gmail.com मा पठाउन इमेल एप खुल्दैछ।"
    }
  };

  let currentLang = localStorage.getItem("amar_lang") || "en";

  function applyLanguage(lang) {
    currentLang = lang === "ne" ? "ne" : "en";
    localStorage.setItem("amar_lang", currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-en][data-ne]").forEach((el) => {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    document.querySelectorAll("[data-placeholder-en][data-placeholder-ne]").forEach((el) => {
      el.setAttribute("placeholder", el.getAttribute(`data-placeholder-${currentLang}`));
    });

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage(currentLang);

  // Mobile menu toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Header scroll state & active section link
  const sections = document.querySelectorAll("section[id]");

  function onScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }

    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Contact form handler
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = MESSAGES[currentLang].missing;
        formFeedback.className = "form-feedback error";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = MESSAGES[currentLang].invalidEmail;
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent = MESSAGES[currentLang].success;
      formFeedback.className = "form-feedback success";

      const subject = encodeURIComponent(`Website Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:amarsecondaryschool19@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }
});
