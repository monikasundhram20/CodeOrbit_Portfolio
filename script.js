(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.getElementById("themeIconSun");
  const moonIcon = document.getElementById("themeIconMoon");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Theme initialization & toggle
  function isDarkActive() {
    const explicit = root.getAttribute("data-theme");
    if (explicit) return explicit === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function syncThemeIcons() {
    const dark = isDarkActive();
    if (sunIcon && moonIcon) {
      sunIcon.style.display = dark ? "block" : "none";
      moonIcon.style.display = dark ? "none" : "block";
    }
  }

  try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      root.setAttribute("data-theme", savedTheme);
    }
  } catch (e) {
    // Ignore storage access errors
  }
  syncThemeIcons();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = isDarkActive() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        // Ignore storage access errors
      }
      syncThemeIcons();
    });
  }

  // Mobile navigation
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

  // Subtle role typing effect
  const typingEl = document.getElementById("typingText");
  if (typingEl) {
    const roles = [
      "Web Developer",
      "Frontend Enthusiast",
      "Python & FastAPI Learner",
      "Problem Solver"
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
      } else {
        charIdx++;
      }
      typingEl.textContent = current.slice(0, charIdx);

      let delay = deleting ? 40 : 80;
      if (!deleting && charIdx === current.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    }

    setTimeout(tick, 1800);
  }

  // Intersection Observer for reveal, counters, and skill bars
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");

        entry.target.querySelectorAll(".skill-fill").forEach(function (bar) {
          const targetWidth = bar.getAttribute("data-width");
          if (targetWidth) {
            bar.style.width = targetWidth + "%";
          }
        });

        entry.target.querySelectorAll("[data-count]").forEach(function (counter) {
          const target = parseInt(counter.getAttribute("data-count"), 10);
          const suffix = counter.getAttribute("data-suffix") || "";
          let count = 0;
          const stepMs = Math.max(40, Math.floor(600 / Math.max(target, 1)));
          const timer = setInterval(function () {
            count++;
            counter.textContent = count + (count >= target ? suffix : "");
            if (count >= target) {
              clearInterval(timer);
            }
          }, stepMs);
        });

        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });

  // Skill filter tabs
  const skillTabs = document.querySelectorAll(".skill-tab");
  const skillItems = document.querySelectorAll(".skill-item");

  skillTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const filter = tab.getAttribute("data-filter");
      skillTabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      skillItems.forEach(function (item) {
        const category = item.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        item.classList.toggle("hidden", !visible);
      });
    });
  });

  // Scroll progress, back-to-top, and active nav link
  const navLinks = navMenu ? Array.from(navMenu.querySelectorAll("a")) : [];
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  window.addEventListener(
    "scroll",
    function () {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const maxScroll = doc.scrollHeight - doc.clientHeight;

      if (scrollProgress) {
        scrollProgress.style.width = (maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0) + "%";
      }

      if (backToTop) {
        backToTop.classList.toggle("show", scrollTop > 420);
      }

      let activeId = "home";
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= 140) {
          activeId = section.id;
        }
      });

      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
      });
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Copy email with toast feedback
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      const email = "monikasundhram20@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showToast("Copied: " + email);
          },
          function () {
            showToast("Email: " + email);
          }
        );
      } else {
        showToast("Email: " + email);
      }
    });
  }

  // Project case study modal
  const caseStudies = {
    qlearn: {
      meta: "PROJECT 01 · 2025",
      title: "Q-Learn — Quantum Learning Platform",
      summary:
        "Built to bridge the gap between abstract quantum mechanics theory and hands-on experimentation. Students can read structured lessons, test their understanding via quizzes, and simulate real quantum circuits.",
      highlights: [
        "Modular React frontend for progressive lesson paths and interactive quiz feedback.",
        "FastAPI backend serving circuit simulation results powered by Qiskit.",
        "SQLite persistence for user progress and quiz scores.",
        "Rule-based AI tutor that gives contextual hints when learners get stuck."
      ],
      tags: ["React", "FastAPI", "SQLite", "Qiskit"]
    },
    expense: {
      meta: "PROJECT 02 · 2024",
      title: "Expense Tracker",
      summary:
        "A lightweight personal finance tracker designed for clarity and speed, helping users record daily transactions, categorize spending, and review monthly totals at a glance.",
      highlights: [
        "Responsive HTML, CSS, and vanilla JavaScript interface for quick entry and editing.",
        "Flask REST endpoints handling CRUD operations cleanly.",
        "SQLite database storing categorized transactions and monthly summaries.",
        "Clear category-wise breakdown to spot spending patterns."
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
    const data = caseStudies[key];
    if (!data || !modal) return;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights
      .map(function (item) {
        return "<li>" + item + "</li>";
      })
      .join("");
    modalTags.innerHTML = data.tags
      .map(function (tag) {
        return '<span class="tech-tag">' + tag + "</span>";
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

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
})();
