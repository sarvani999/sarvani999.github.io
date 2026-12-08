document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const toast = document.getElementById("toast");

  // ---------- Year ----------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- Toast Helper ----------
  let toastTimeout;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  // ---------- Theme Switcher ----------
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    showToast(`Switched to ${next} mode`);
  });

  // ---------- Mobile Menu ----------
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Project Category Filters ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // ---------- Interactive FinAudit.AI Pipeline Explorer ----------
  const pipelineStages = [
    {
      badge: "Stage 01 · Extraction & Validation",
      title: "Document Parser Agent",
      desc: "Extracts structured B2B invoice fields under strict Pydantic v2 contracts, validating 15-digit GSTINs and Indian Rupee thresholds before downstream routing."
    },
    {
      badge: "Stage 02 · Grounded Verification",
      title: "Policy RAG Agent",
      desc: "Performs semantic retrieval using local FastEmbed embeddings and Neon PostgreSQL (pgvector) to ground compliance checks against corporate procurement rules."
    },
    {
      badge: "Stage 03 · Autonomous Decisioning",
      title: "Compliance Agent",
      desc: "Evaluates parsed invoice attributes against retrieved procurement policies via Groq 120B inside LangGraph, completing standard B2B audits in under 1.2 seconds."
    },
    {
      badge: "Stage 04 · Governance Gate",
      title: "Human-in-the-Loop (HITL) interrupt()",
      desc: "Halts workflow execution via LangGraph interrupt() on high-risk breaches (such as requisitions >50L lacking a PO) until managerial authorization is granted."
    },
    {
      badge: "Stage 05 · Persistence & Telemetry",
      title: "FastAPI Console & PostgreSQL Audit Ledger",
      desc: "Streams live multi-agent execution telemetry, manages managerial review queues, and persists deterministic audit trails into PostgreSQL."
    }
  ];

  const pipelineNodes = document.querySelectorAll(".pipeline-node");
  const pipelineDetail = document.getElementById("pipelineDetail");

  pipelineNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const idx = Number(node.dataset.step);
      const stage = pipelineStages[idx];
      if (!stage || !pipelineDetail) return;

      pipelineNodes.forEach((n) => n.classList.remove("active"));
      node.classList.add("active");

      pipelineDetail.innerHTML = `
        <div class="detail-badge">${stage.badge}</div>
        <h4>${stage.title}</h4>
        <p>${stage.desc}</p>
      `;
    });
  });

  // ---------- Copy to Clipboard ----------
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}" to clipboard`);
      } catch {
        showToast(`Copy unavailable — please copy: ${value}`);
      }
    });
  });

  // ---------- Contact Form (Mailto Composer) ----------
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:sarvanikala@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
  });

  // ---------- Scroll Reveal & Active Nav ----------
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((section) => sectionObserver.observe(section));
});
