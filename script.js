(function () {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const backToTop = document.getElementById("backToTop");
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Mobile Menu Toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll Reveal, Skill Bars & Counters
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");

        entry.target.querySelectorAll(".skill-bar-fill").forEach(function (bar) {
          const width = bar.getAttribute("data-width");
          if (width) bar.style.width = width + "%";
        });

        entry.target.querySelectorAll("[data-count]").forEach(function (counter) {
          const target = parseInt(counter.getAttribute("data-count"), 10);
          const suffix = counter.getAttribute("data-suffix") || "";
          let current = 0;
          const stepMs = Math.max(50, Math.floor(600 / Math.max(target, 1)));
          const timer = setInterval(function () {
            current++;
            counter.textContent = current + (current >= target ? suffix : "");
            if (current >= target) clearInterval(timer);
          }, stepMs);
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
  });

  // Active Nav Link & Back to Top
  const navLinks = navMenu ? Array.from(navMenu.querySelectorAll("a")) : [];
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  window.addEventListener(
    "scroll",
    function () {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      if (backToTop) {
        backToTop.classList.toggle("show", scrollTop > 420);
      }

      let currentId = "home";
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= 160) {
          currentId = sec.id;
        }
      });

      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
      });
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Contact Form -> Pre-filled mailto
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const phone = document.getElementById("senderPhone").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      const bodyLines = [
        "Name: " + name,
        "Email: " + email,
        phone ? "Phone: " + phone : "",
        "",
        message
      ].filter(Boolean).join("\n");

      const mailtoUrl =
        "mailto:monikasundhram20@gmail.com?subject=" +
        encodeURIComponent(subject || "Portfolio Inquiry") +
        "&body=" +
        encodeURIComponent(bodyLines);

      window.location.href = mailtoUrl;
    });
  }

  // Project Modal
  const projectsData = {
    qlearn: {
      meta: "2025 · QUANTUM LEARNING PLATFORM",
      title: "Q-Learn – Quantum Learning Platform",
      summary:
        "A web platform to learn quantum computing concepts with interactive simulations and quizzes.",
      highlights: [
        "Lesson modules and quiz system",
        "Circuit lab using Qiskit",
        "Rule-based AI tutor"
      ],
      tags: ["React", "FastAPI", "SQLite", "Qiskit"]
    },
    expense: {
      meta: "2024 · PERSONAL FINANCE APP",
      title: "Expense Tracker",
      summary:
        "A personal finance web app to track daily expenses and manage budgets.",
      highlights: [
        "Add, edit and delete expenses",
        "Category-wise view",
        "Monthly summary"
      ],
      tags: ["HTML", "CSS", "JavaScript", "Flask", "SQLite"]
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTags = document.getElementById("modalTags");

  function openModal(key) {
    const data = projectsData[key];
    if (!data || !modal) return;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights
      .map(function (h) {
        return "<li>" + h + "</li>";
      })
      .join("");
    modalTags.innerHTML = data.tags
      .map(function (t) {
        return '<span class="amber-pill">' + t + "</span>";
      })
      .join("");
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-project]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-project"));
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
})();
