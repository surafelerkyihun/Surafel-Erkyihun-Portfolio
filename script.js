/* ============================================================
   SURAFEL ERKYIHUN — PORTFOLIO
   script.js
   ------------------------------------------------------------
   Features:
   1. Personal configuration
   2. Dynamic content
   3. Dark / light theme
   4. Mobile navigation
   5. Typing animation
   6. Scroll reveal animations
   7. Skills, projects and timeline
   8. Contact form validation
   9. Cursor glow
  10. Animated night sky
  11. Back-to-top button
   ============================================================ */

(() => {
  "use strict";

  /* ==========================================================
     1. PERSONAL CONFIGURATION
     Edit your personal information here.
     ========================================================== */

  const PERSONAL_CONFIG = {
    name: "Surafel Erkyihun",
    title: "Frontend Developer",

    intro:
      "I create modern, responsive and user-friendly digital experiences.",

    about:
      "I am a Computer Science student and aspiring Frontend Developer passionate about creating beautiful, responsive and interactive websites. I enjoy learning new technologies, improving my skills and turning creative ideas into practical digital experiences.",

    location: "Ethiopia",
    email: "surafelerkyihun0@gmail.com",
    phone: "+251 907 149 276",

    profileImage: "photo_2026-12-26_16-17-38.jpg",
    aboutImage: "images/about.jpg",

    resumeUrl: "#",

    professions: [
      "Frontend Developer",
      "UI/UX Enthusiast",
      "Creative Problem Solver",
      "Computer Science Student"
    ],

    experience: "Beginner / Student",

    motto: "Building ideas into beautiful digital experiences.",

    colors: {
      primary: "#6366F1",
      secondary: "#8B5CF6",
      accent: "#F5C451",
      darkBg: "#0B1020",
      lightBg: "#F8FAFC",
      text: "#F8FAFC"
    },

    settings: {
      defaultTheme: "dark",
      animations: true,
      cursorGlow: true,
      typingSpeed: 75,
      typingPause: 1400
    },

    socialLinks: [
      {
        name: "GitHub",
        url: "https://github.com/",
        icon: "github"
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/",
        icon: "linkedin"
      },
      {
        name: "Telegram",
        url: "https://t.me/sura_royal",
        icon: "telegram"
      },
      {
        name: "Facebook",
        url: "https://facebook.com/Sura_royal",
        icon: "facebook"
      },
      {
        name: "Instagram",
        url: "https://instagram.com/Sura_royal",
        icon: "instagram"
      }
    ],

    skills: [
      { name: "HTML5", level: 88, category: "Frontend" },
      { name: "CSS3", level: 82, category: "Frontend" },
      { name: "JavaScript", level: 72, category: "Frontend" },
      { name: "Responsive Design", level: 78, category: "Design" },
      { name: "UI/UX Design", level: 65, category: "Design" },
      { name: "Git & GitHub", level: 62, category: "Tools" }
    ],

    projects: [
      {
        title: "Personal Portfolio",
        description:
          "A modern personal portfolio website showcasing my skills, projects and professional journey.",
        image: "images/project1.jpg",
        tags: ["HTML", "CSS", "JavaScript"],
        live: "#",
        github: "#"
      },
      {
        title: "Landing Page",
        description:
          "A responsive landing page designed with a clean layout, attractive visuals and smooth interactions.",
        image: "images/project2.jpg",
        tags: ["HTML", "CSS", "Responsive"],
        live: "#",
        github: "#"
      },
      {
        title: "JavaScript Application",
        description:
          "An interactive JavaScript application demonstrating DOM manipulation and frontend functionality.",
        image: "images/project3.jpg",
        tags: ["JavaScript", "HTML", "CSS"],
        live: "#",
        github: "#"
      }
    ],

    timeline: [
      {
        period: "2024 – Present",
        title: "Computer Science Student",
        description:
          "Developing my foundation in computer science, programming and software development."
      },
      {
        period: "2023 – 2024",
        title: "Learning Web Design",
        description:
          "Started exploring HTML, CSS and the fundamentals of creating websites."
      },
      {
        period: "2022 – 2023",
        title: "First Steps in Coding",
        description:
          "Began developing an interest in technology and programming."
      },
      {
        period: "Ongoing",
        title: "Continuous Learning",
        description:
          "Improving my frontend development skills and exploring modern web technologies."
      }
    ],

    contact: {
      formEndpoint: ""
    },

    footerText:
      "Designed and developed with passion by Surafel Erkyihun."
  };

  // Make configuration accessible for customization.
  window.PORTFOLIO_CONFIG = PERSONAL_CONFIG;


  /* ==========================================================
     2. HELPER FUNCTIONS
     ========================================================== */

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);

  const setText = (selector, value) => {
    const element = $(selector);

    if (element) {
      element.textContent = value;
    }
  };

  const setAttribute = (selector, attribute, value) => {
    const element = $(selector);

    if (element && value) {
      element.setAttribute(attribute, value);
    }
  };

  const safeExternalLink = url =>
    /^https?:\/\//i.test(url || "");

  const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* ==========================================================
     3. PERSONAL INFORMATION
     ========================================================== */

  function applyPersonalInformation() {
    const config = PERSONAL_CONFIG;

    $$("[data-bind]").forEach(element => {
      const key = element.dataset.bind;

      if (key in config) {
        element.textContent = config[key];
      }
    });

    $$("[data-href]").forEach(element => {
      const key = element.dataset.href;

      if (key in config) {
        const value = config[key];

        if (key === "email") {
          element.href = `mailto:${value}`;
        } else if (key === "phone") {
          element.href = `tel:${value.replace(/\s/g, "")}`;
        } else {
          element.href = value;
        }
      }
    });

    $$("[data-image]").forEach(element => {
      const key = element.dataset.image;

      if (config[key]) {
        element.src = config[key];
      }
    });

    const profileImage = $("#profileImg");
    const aboutImage = $("#aboutImg");

    if (profileImage) {
      profileImage.src = config.profileImage;
      profileImage.alt = `${config.name} — Profile photo`;
    }

    if (aboutImage) {
      aboutImage.src = config.aboutImage;
      aboutImage.alt = `About ${config.name}`;
    }

    const resumeButton = $("#resumeBtn");

    if (resumeButton) {
      resumeButton.href = config.resumeUrl;

      if (config.resumeUrl === "#") {
        resumeButton.addEventListener("click", event => {
          event.preventDefault();
          showToast("Add your CV file URL in PERSONAL_CONFIG.");
        });
      }
    }

    const year = new Date().getFullYear();

    $$("[data-year]").forEach(element => {
      element.textContent = year;
    });

    setText("#currentYear", year);
  }


  /* ==========================================================
     4. THEME SWITCHER
     ========================================================== */

  function initializeTheme() {
    const html = document.documentElement;
    const themeButton = $("#themeToggle");

    const savedTheme = localStorage.getItem("portfolio-theme");

    const initialTheme =
      savedTheme ||
      PERSONAL_CONFIG.settings.defaultTheme ||
      "dark";

    html.dataset.theme = initialTheme;

    updateThemeButton();

    if (themeButton) {
      themeButton.addEventListener("click", () => {
        const currentTheme = html.dataset.theme;

        const newTheme =
          currentTheme === "dark" ? "light" : "dark";

        html.dataset.theme = newTheme;

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton();
      });
    }

    function updateThemeButton() {
      if (!themeButton) return;

      const isDark = html.dataset.theme === "dark";

      themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );

      themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
      );
    }
  }


  /* ==========================================================
     5. MOBILE NAVIGATION
     ========================================================== */

  function initializeNavigation() {
    const hamburger = $("#hamburger");
    const navLinks = $("#navLinks");

    if (!hamburger || !navLinks) return;

    function closeMenu() {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");

      hamburger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }

    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      hamburger.classList.toggle("active", isOpen);

      hamburger.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      document.body.classList.toggle("menu-open", isOpen);
    });

    $$(".nav-link", navLinks).forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navLinks.contains(event.target) &&
        !hamburger.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }


  /* ==========================================================
     6. TYPING ANIMATION
     ========================================================== */

  function initializeTyping() {
    const typedElement = $("#typed");

    if (!typedElement) return;

    const words = PERSONAL_CONFIG.professions;

    if (!words.length) return;

    if (prefersReducedMotion) {
      typedElement.textContent = words[0];
      return;
    }

    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function type() {
      const currentWord = words[wordIndex];

      if (!deleting) {
        characterIndex++;

        typedElement.textContent =
          currentWord.substring(0, characterIndex);

        if (characterIndex === currentWord.length) {
          deleting = true;

          setTimeout(
            type,
            PERSONAL_CONFIG.settings.typingPause
          );

          return;
        }
      } else {
        characterIndex--;

        typedElement.textContent =
          currentWord.substring(0, characterIndex);

        if (characterIndex === 0) {
          deleting = false;

          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      const speed = deleting ? 35 : PERSONAL_CONFIG.settings.typingSpeed;

      setTimeout(type, speed);
    }

    type();
  }


  /* ==========================================================
     7. SOCIAL LINKS
     ========================================================== */

  function initializeSocialLinks() {
    const containers = $$("[data-socials]");

    if (!containers.length) return;

    const icons = {
      github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.88.13 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z"/></svg>`,

      linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8 18H5V9h3v9ZM6.5 7.75a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.37c0-1.04-.02-2.37-1.45-2.37-1.45 0-1.67 1.13-1.67 2.3V18h-3V9h2.88v1.23h.04A3.16 3.16 0 0 1 15.65 8c3.04 0 3.35 2 3.35 4.6V18Z"/></svg>`,

      telegram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.8 3.2 18.5 20c-.25 1.19-.92 1.48-1.86.92l-5.15-3.8-2.49 2.4c-.27.28-.5.51-1.02.51l.37-5.24 9.54-8.62c.42-.37-.09-.58-.65-.21L5.45 13.38.37 11.79c-1.1-.34-1.12-1.1.23-1.63L20.46 2.5c.91-.34 1.7.22 1.34.7Z"/></svg>`,

      facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.87.24-1.46 1.5-1.46h1.7V3.96c-.3-.04-1.35-.13-2.56-.13-2.53 0-4.26 1.54-4.26 4.37V10H7v3h2.88v8h3.62Z"/></svg>`,

      instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"/></svg>`
    };

    containers.forEach(container => {
      container.innerHTML = PERSONAL_CONFIG.socialLinks
        .map(social => {
          const validUrl = safeExternalLink(social.url);

          return `
            <a
              class="social-link"
              href="${validUrl ? escapeHTML(social.url) : "#"}"
              aria-label="${escapeHTML(social.name)}"
              title="${escapeHTML(social.name)}"
              ${validUrl ? 'target="_blank" rel="noopener noreferrer"' : ""}
            >
              ${icons[social.icon] || ""}
            </a>
          `;
        })
        .join("");
    });
  }


  /* ==========================================================
     8. SKILLS RENDERING
     ========================================================== */

  function renderSkills() {
    const skillGrid = $("#skillGrid");

    if (!skillGrid) return;

    skillGrid.innerHTML = PERSONAL_CONFIG.skills
      .map((skill, index) => {
        const level = Math.min(
          100,
          Math.max(0, Number(skill.level) || 0)
        );

        return `
          <article class="skill-card reveal" style="--delay:${index * 80}ms">
            <div class="skill-top">
              <span class="skill-name">${escapeHTML(skill.name)}</span>
              <span class="skill-pct">${level}%</span>
            </div>

            <div class="skill-bar">
              <div
                class="skill-fill"
                data-level="${level}"
                style="width:0%"
              ></div>
            </div>
          </article>
        `;
      })
      .join("");

    observeReveals();
  }


  /* ==========================================================
     9. PROJECT RENDERING
     ========================================================== */

  function renderProjects() {
    const projectGrid = $("#projectGrid");

    if (!projectGrid) return;

    projectGrid.innerHTML = PERSONAL_CONFIG.projects
      .map((project, index) => {
        const tags = project.tags
          .map(tag => `<span class="tag">${escapeHTML(tag)}</span>`)
          .join("");

        const liveLink = safeExternalLink(project.live);
        const githubLink = safeExternalLink(project.github);

        return `
          <article class="project-card reveal" style="--delay:${index * 100}ms">

            <div class="project-media">
              <img
                src="${escapeHTML(project.image)}"
                alt="${escapeHTML(project.title)}"
                loading="lazy"
              />
            </div>

            <div class="project-body">

              <h3 class="project-title">
                ${escapeHTML(project.title)}
              </h3>

              <p class="project-desc">
                ${escapeHTML(project.description)}
              </p>

              <div class="tags">
                ${tags}
              </div>

              <div class="project-actions">
                ${
                  liveLink
                    ? `<a href="${escapeHTML(project.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Live Demo ↗</a>`
                    : ""
                }

                ${
                  githubLink
                    ? `<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost">GitHub ↗</a>`
                    : ""
                }
              </div>

            </div>
          </article>
        `;
      })
      .join("");

    observeReveals();
  }


  /* ==========================================================
     10. TIMELINE RENDERING
     ========================================================== */

  function renderTimeline() {
    const timeline = $("#timeline");

    if (!timeline) return;

    timeline.innerHTML = PERSONAL_CONFIG.timeline
      .map(item => `
        <article class="timeline-item reveal">

          <div class="timeline-dot"></div>

          <div class="timeline-content">

            <span class="timeline-period">
              ${escapeHTML(item.period)}
            </span>

            <h3 class="timeline-title">
              ${escapeHTML(item.title)}
            </h3>

            <p class="timeline-text">
              ${escapeHTML(item.description)}
            </p>

          </div>

        </article>
      `)
      .join("");

    observeReveals();
  }


  /* ==========================================================
     11. SCROLL REVEAL ANIMATIONS
     ========================================================== */

  let revealObserver;

  function observeReveals() {
    const revealElements = $$(".reveal");

    if (!PERSONAL_CONFIG.settings.animations || prefersReducedMotion) {
      revealElements.forEach(element => {
        element.classList.add("in");
      });

      animateSkillBars();
      return;
    }

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach(element => {
        element.classList.add("in");
      });

      animateSkillBars();
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");

              if (entry.target.querySelector(".skill-fill")) {
                animateSkillBars(entry.target);
              }

              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -40px 0px"
        }
      );
    }

    revealElements.forEach(element => {
      if (!element.classList.contains("in")) {
        revealObserver.observe(element);
      }
    });
  }

  function animateSkillBars(parent = document) {
    $$(".skill-fill", parent).forEach(bar => {
      const level = bar.dataset.level;

      bar.style.width = `${level}%`;
    });
  }


  /* ==========================================================
     12. CURSOR GLOW
     ========================================================== */

  function initializeCursorGlow() {
    const glow = $("#cursorGlow");

    if (
      !glow ||
      !PERSONAL_CONFIG.settings.cursorGlow ||
      prefersReducedMotion ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      if (glow) glow.style.display = "none";
      return;
    }

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    });

    function animate() {
      currentX += (mouseX - currentX) * 0.12;
      currentY += (mouseY - currentY) * 0.12;

      glow.style.transform =
        `translate3d(${currentX}px, ${currentY}px, 0)`;

      requestAnimationFrame(animate);
    }

    animate();
  }


  /* ==========================================================
     13. ANIMATED NIGHT SKY
     ========================================================== */

  function initializeNightSky() {
    const canvas = $("#skyCanvas");

    if (!canvas || prefersReducedMotion) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let width;
    let height;
    let stars = [];

    const starCount = window.innerWidth < 600 ? 55 : 110;

    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * ratio;
      canvas.height = height * ratio;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      createStars();
    }

    function createStars() {
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.3 + 0.2,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.006 + 0.002
      }));
    }

    function drawStars() {
      context.clearRect(0, 0, width, height);

      stars.forEach(star => {
        star.alpha += star.speed;

        if (star.alpha > 0.9 || star.alpha < 0.2) {
          star.speed *= -1;
        }

        context.beginPath();

        context.arc(
          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2
        );

        context.fillStyle =
          `rgba(255,255,255,${star.alpha})`;

        context.fill();
      });

      requestAnimationFrame(drawStars);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    drawStars();
  }


  /* ==========================================================
     14. CONTACT FORM VALIDATION
     ========================================================== */

  function initializeContactForm() {
    const form = $("#contactForm");

    if (!form) return;

    const fields = {
      name: $("#cf-name"),
      email: $("#cf-email"),
      subject: $("#cf-subject"),
      message: $("#cf-message")
    };

    const errors = {
      name: $("#nameError"),
      email: $("#emailError"),
      subject: $("#subjectError"),
      message: $("#messageError")
    };

    const status = $("#formStatus");

    function showError(field, message) {
      const input = fields[field];
      const error = errors[field];

      if (error) {
        error.textContent = message;
      }

      if (input) {
        input.setAttribute("aria-invalid", "true");
      }
    }

    function clearError(field) {
      const input = fields[field];
      const error = errors[field];

      if (error) {
        error.textContent = "";
      }

      if (input) {
        input.removeAttribute("aria-invalid");
      }
    }

    function validate() {
      let valid = true;

      const name = fields.name?.value.trim() || "";
      const email = fields.email?.value.trim() || "";
      const subject = fields.subject?.value.trim() || "";
      const message = fields.message?.value.trim() || "";

      Object.keys(fields).forEach(clearError);

      if (name.length < 2) {
        showError("name", "Please enter at least 2 characters.");
        valid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        showError("email", "Please enter a valid email address.");
        valid = false;
      }

      if (subject.length < 3) {
        showError("subject", "Please enter a subject.");
        valid = false;
      }

      if (message.length < 10) {
        showError("message", "Message must contain at least 10 characters.");
        valid = false;
      }

      return valid;
    }

    Object.entries(fields).forEach(([key, input]) => {
      if (!input) return;

      input.addEventListener("input", () => {
        clearError(key);
      });
    });

    form.addEventListener("submit", async event => {
      event.preventDefault();

      if (!validate()) {
        if (status) {
          status.textContent = "Please correct the highlighted fields.";
        }

        return;
      }

      const submitButton = $('button[type="submit"]', form);

      const originalText = submitButton?.textContent;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      const formData = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        subject: fields.subject.value.trim(),
        message: fields.message.value.trim()
      };

      try {
        if (PERSONAL_CONFIG.contact.formEndpoint) {
          const response = await fetch(
            PERSONAL_CONFIG.contact.formEndpoint,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(formData)
            }
          );

          if (!response.ok) {
            throw new Error("Message could not be sent.");
          }

          if (status) {
            status.textContent = "Your message was sent successfully!";
          }

          form.reset();

        } else {
          const mailSubject = encodeURIComponent(formData.subject);

          const mailBody = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n\n` +
            `${formData.message}`
          );

          const mailto =
            `mailto:${PERSONAL_CONFIG.email}` +
            `?subject=${mailSubject}` +
            `&body=${mailBody}`;

          if (status) {
            status.textContent =
              "Opening your email application to send the message.";
          }

          window.location.href = mailto;
        }

      } catch (error) {
        if (status) {
          status.textContent =
            "Something went wrong. Please try again later.";
        }

        console.error("Contact form error:", error);

      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalText || "Send Message";
        }
      }
    });
  }


  /* ==========================================================
     15. BACK TO TOP
     ========================================================== */

  function initializeBackToTop() {
    const button = $("#toTop");

    if (!button) return;

    function updateButton() {
      button.classList.toggle(
        "visible",
        window.scrollY > 450
      );
    }

    window.addEventListener("scroll", updateButton, {
      passive: true
    });

    updateButton();

    button.addEventListener("click", event => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }


  /* ==========================================================
     16. NAVIGATION SCROLL EFFECT
     ========================================================== */

  function initializeScrollEffects() {
    const nav = $(".nav");

    if (!nav) return;

    function updateNavigation() {
      nav.classList.toggle("scrolled", window.scrollY > 30);
    }

    window.addEventListener("scroll", updateNavigation, {
      passive: true
    });

    updateNavigation();
  }


  /* ==========================================================
     17. ACTIVE NAVIGATION LINK
     ========================================================== */

  function initializeActiveNavigation() {
    const sections = $$("main section[id]");
    const links = $$(".nav-link[href^='#']");

    if (!sections.length || !links.length) return;

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          links.forEach(link => {
            const active =
              link.getAttribute("href") === `#${entry.target.id}`;

            link.classList.toggle("active", active);

            if (active) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      {
        threshold: 0,
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => observer.observe(section));
  }


  /* ==========================================================
     18. IMAGE FALLBACK
     ========================================================== */

  function initializeImageFallback() {
    $$("img").forEach(image => {
      image.addEventListener("error", () => {
        image.classList.add("image-error");

        image.alt = image.alt || "Image unavailable";
      });
    });
  }


  /* ==========================================================
     19. TOAST NOTIFICATION
     ========================================================== */

  function showToast(message) {
    let toast = $("#portfolioToast");

    if (!toast) {
      toast = document.createElement("div");

      toast.id = "portfolioToast";
      toast.className = "portfolio-toast";

      toast.setAttribute("role", "status");

      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toast.hideTimer);

    toast.hideTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }


  /* ==========================================================
     20. INITIALIZE EVERYTHING
     ========================================================== */

  function initializePortfolio() {
    applyPersonalInformation();

    initializeTheme();

    initializeNavigation();

    initializeTyping();

    initializeSocialLinks();

    renderSkills();

    renderProjects();

    renderTimeline();

    observeReveals();

    initializeCursorGlow();

    initializeNightSky();

    initializeContactForm();

    initializeBackToTop();

    initializeScrollEffects();

    initializeActiveNavigation();

    initializeImageFallback();

    console.log(
      "%cWelcome to Surafel's Portfolio!",
      "color:#8B5CF6;font-size:18px;font-weight:bold;"
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializePortfolio
    );
  } else {
    initializePortfolio();
  }

})();