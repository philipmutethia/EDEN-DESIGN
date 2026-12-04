const PROJECTS = [
  {
    id: "eden-identity",
    title: "Eden Designs — Primary Brand Identity",
    categoryKey: "branding",
    categoryLabel: "Brand Identity",
    service: "Logo and Brand Identity",
    image: "assets/eden-designs-logo.jpg",
    tools: "Adobe Illustrator • Photoshop",
    description:
      "Geometric brand mark and identity system engineered around sharp angular forms and bold modern typography.",
    concept:
      "Build a recognizable studio emblem combining angular geometry with high-contrast color accents.",
    process:
      "Constructed vector grid proportions and wordmark spacing in Illustrator for clarity across print and digital.",
    outcome:
      "A scalable identity system used across studio flyers, social media, and digital platforms.",
  },
  {
    id: "eden-services-flyer",
    title: "Eden Graphic Designs — Services Flyer",
    categoryKey: "posters",
    categoryLabel: "Posters & Campaigns",
    service: "Graphic and Label Design",
    image: "assets/poster-eden-services.jpg",
    tools: "Adobe Photoshop • Illustrator",
    description:
      "Clean promotional services flyer highlighting branding, logo design, label design, and digital solutions.",
    concept:
      "Present Eden Designs' core service pillars in a scannable, conversion-focused layout.",
    process:
      "Organized typography hierarchy, service blocks, and contact callouts with balanced contrast.",
    outcome:
      "A share-ready studio promotional asset built for WhatsApp, Instagram, and print.",
  },
  {
    id: "jamhuri-day",
    title: "Happy Jamhuri Day — Campaign Visual",
    categoryKey: "posters",
    categoryLabel: "Posters & Campaigns",
    service: "Social Media Design",
    image: "assets/poster-jamhuri-day.jpg",
    tools: "Adobe Photoshop",
    description:
      "Commemorative holiday campaign graphic celebrating Jamhuri Day with modern Eden Designs branding.",
    concept:
      "Blend national heritage motifs with a refined, contemporary studio aesthetic.",
    process:
      "Balanced color accents, commemorative typography, and clean logo placement.",
    outcome:
      "An engaging seasonal social visual strengthening brand presence.",
  },
  {
    id: "sunrise-cafe",
    title: "Sunrise Cafe — Menu & Offers Poster",
    categoryKey: "posters",
    categoryLabel: "Posters & Campaigns",
    service: "Posters and Advertising",
    image: "assets/poster-sunrise-cafe.jpg",
    tools: "Adobe Photoshop • Layout",
    description:
      "Warm, appetizing cafe menu poster highlighting brewed coffee, teas, and daily specials.",
    concept:
      "Pair inviting cafe warmth with crisp pricing and item legibility.",
    process:
      "Arranged product photography and structured menu columns for quick customer scanning.",
    outcome:
      "A commercial promotional piece suitable for in-store display and digital ads.",
  },
  {
    id: "vibe-connect",
    title: "Vibe Connect — Event Discovery Web UI",
    categoryKey: "digital",
    categoryLabel: "Digital & UI/UX",
    service: "Website Design",
    image: "assets/vibe-connect-discover.jpg",
    tools: "Figma • Responsive Web",
    description:
      "Event discovery web platform featuring search, category filters, and trending event cards.",
    concept:
      "Make local event discovery effortless through clean card hierarchy and prominent search.",
    process:
      "Mapped user discovery flows and designed responsive desktop and mobile grids in Figma.",
    outcome:
      "A cohesive web interface ready for modern frontend implementation.",
  },
  {
    id: "designease-ui",
    title: "DesignEase — Interior Design Mobile App",
    categoryKey: "digital",
    categoryLabel: "Digital & UI/UX",
    service: "UI/UX Design",
    image: "assets/uiux-designease-explore.jpg",
    tools: "Figma • Prototyping",
    description:
      "Dark-mode interior discovery mobile UI featuring Living Room, Bedroom, and Kitchen collections.",
    concept:
      "Let interior photography shine against a refined dark mobile interface.",
    process:
      "Crafted onboarding, discovery, gallery, and premium conversion screens with consistent spacing.",
    outcome:
      "An intuitive, polished mobile UI system built for visual inspiration.",
  },
];

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Understand the vision.",
    description:
      "We begin by listening closely to your goals, audience, and brand message so every design decision has a clear purpose.",
    activities: ["Creative Brief", "Audience Alignment", "Brand Voice", "Scope Definition"],
  },
  {
    step: "02",
    title: "Research",
    subtitle: "Explore ideas and possibilities.",
    description:
      "We study visual benchmarks, typography pairings, and color directions to uncover original opportunities for your brand.",
    activities: ["Visual Exploration", "Moodboards", "Color Studies", "Direction Framing"],
  },
  {
    step: "03",
    title: "Create",
    subtitle: "Develop the visual concept.",
    description:
      "Concepts come to life through vector construction, layout composition, and high-fidelity digital prototyping.",
    activities: ["Sketching & Wireframes", "Vector Execution", "Visual Hierarchy", "Mockups"],
  },
  {
    step: "04",
    title: "Refine",
    subtitle: "Perfect every detail.",
    description:
      "Through collaborative feedback, we calibrate spacing, contrast, and responsiveness until every detail feels intentional.",
    activities: ["Client Feedback", "Grid Calibration", "Contrast Audit", "Final Polish"],
  },
  {
    step: "05",
    title: "Deliver",
    subtitle: "Present the final experience.",
    description:
      "Final assets are delivered cleanly in print- and web-ready formats so your brand can launch with confidence.",
    activities: ["Print & Web Exports", "Source Files", "Usage Guidance", "Launch Handover"],
  },
];

// Sticky Navbar & Active Section Highlight
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    const pos = window.scrollY + 180;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (pos >= top && pos < top + height) {
        navLinks.forEach((l) =>
          l.classList.toggle("active", l.dataset.section === sec.id)
        );
      }
    });
  },
  { passive: true }
);

// Mobile Drawer
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

menuToggle.addEventListener("click", () => {
  const isOpen = !mobileDrawer.hidden;
  mobileDrawer.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768 && !mobileDrawer.hidden) {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});

// Render Work Grid & Filter
const workGrid = document.getElementById("work-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  const items =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categoryKey === filter);

  workGrid.innerHTML = items
    .map(
      (p) => `
      <article class="work-card">
        <div class="work-thumb" data-project-id="${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="work-cat">${p.categoryLabel}</span>
        </div>
        <div class="work-body">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="work-footer">
            <span class="work-tools">${p.tools}</span>
            <button class="text-link view-project-btn" data-project-id="${p.id}">
              View Details →
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

// Populate Simple Automatic Left-to-Right Home Marquee (3 best designs)
const heroMarqueeTrack = document.getElementById("hero-marquee-track");
if (heroMarqueeTrack) {
  const topThreeIds = ["eden-services-flyer", "jamhuri-day", "sunrise-cafe"];
  const topThree = PROJECTS.filter((p) => topThreeIds.includes(p.id));
  const marqueeMarkup = topThree
    .map(
      (p) => `
      <div class="marquee-card" data-project-id="${p.id}" role="button" tabindex="0" aria-label="View ${p.title}">
        <div class="marquee-thumb">
          <img src="${p.image}" alt="${p.title}" />
        </div>
        <div class="marquee-meta">
          <p class="marquee-title">${p.title}</p>
        </div>
      </div>
    `
    )
    .join("");
  heroMarqueeTrack.innerHTML = marqueeMarkup;

  heroMarqueeTrack.addEventListener("click", (e) => {
    const card = e.target.closest("[data-project-id]");
    if (card) {
      openProjectModal(card.dataset.projectId);
    }
  });

  heroMarqueeTrack.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest("[data-project-id]");
    if (card) {
      e.preventDefault();
      openProjectModal(card.dataset.projectId);
    }
  });
}

// Case Study Modal
const modal = document.getElementById("project-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalRequest = document.getElementById("modal-request");
let currentModalService = "Logo and Brand Identity";
let modalTrigger = null;

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;
  modalTrigger = document.activeElement;
  currentModalService = project.service;
  document.getElementById("modal-category").textContent = project.categoryLabel;
  document.getElementById("modal-title").textContent = project.title;
  const img = document.getElementById("modal-img");
  img.src = project.image;
  img.alt = project.title;
  document.getElementById("modal-concept").textContent = project.concept;
  document.getElementById("modal-process").textContent = project.process;
  document.getElementById("modal-outcome").textContent = project.outcome;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeProjectModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (modalTrigger && typeof modalTrigger.focus === "function") {
    modalTrigger.focus();
  }
}

workGrid.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-project-id]");
  if (trigger) {
    openProjectModal(trigger.dataset.projectId);
  }
});

modalClose.addEventListener("click", closeProjectModal);
modalBackdrop.addEventListener("click", closeProjectModal);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!modal.hidden) {
      closeProjectModal();
    } else if (!mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      menuToggle.focus();
    }
  }
});

const serviceSelect = document.getElementById("c-service");
modalRequest.addEventListener("click", () => {
  serviceSelect.value = currentModalService;
  closeProjectModal();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// Service Inquire Buttons
document.querySelectorAll(".inquire-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    serviceSelect.value = btn.dataset.service;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
});

// Interactive Studio Process
const processTabs = document.getElementById("process-tabs");
const processPanel = document.getElementById("process-panel");
let activeStageIndex = 0;

function renderProcess() {
  processTabs.innerHTML = PROCESS_STAGES.map(
    (s, idx) => `
    <button class="process-tab ${idx === activeStageIndex ? "active" : ""}" data-stage="${idx}">
      <span class="process-step-num">${s.step}</span>
      <div>
        <h3>${s.title}</h3>
        <p>${s.subtitle}</p>
      </div>
    </button>
  `
  ).join("");

  const active = PROCESS_STAGES[activeStageIndex];
  processPanel.innerHTML = `
    <div>
      <p class="eyebrow">Stage ${active.step} of 0${PROCESS_STAGES.length}</p>
      <h3>${active.title}<span class="accent">.</span></h3>
      <p class="process-sub">${active.subtitle}</p>
      <p class="process-desc" style="margin-top: 16px;">${active.description}</p>
    </div>
    <div class="process-activities">
      ${active.activities.map((a) => `<div class="activity-chip">✓ ${a}</div>`).join("")}
    </div>
  `;
}

processTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-stage]");
  if (btn) {
    activeStageIndex = Number(btn.dataset.stage);
    renderProcess();
  }
});

renderProcess();

// Copy Buttons with clipboard API + fallback
function copyTextWithFeedback(btn, text) {
  const showCopied = () => {
    const original = btn.dataset.originalLabel || btn.textContent;
    btn.dataset.originalLabel = original;
    btn.textContent = "Copied ✓";
    setTimeout(() => {
      btn.textContent = original;
    }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showCopied).catch(() => {
      fallbackCopy(text);
      showCopied();
    });
  } else {
    fallbackCopy(text);
    showCopied();
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } catch (_) {}
  document.body.removeChild(ta);
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    copyTextWithFeedback(btn, btn.dataset.copy);
  });
});

// Contact Form
const contactForm = document.getElementById("contact-form");
const feedbackEl = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const service = document.getElementById("c-service").value;
  const budget = document.getElementById("c-budget").value;
  const message = document.getElementById("c-message").value.trim();

  if (!name || !email || !message) {
    feedbackEl.hidden = false;
    feedbackEl.className = "form-feedback error";
    feedbackEl.textContent = "Please fill in your name, email, and project message.";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    feedbackEl.hidden = false;
    feedbackEl.className = "form-feedback error";
    feedbackEl.textContent = "Please enter a valid email address.";
    return;
  }

  const subject = encodeURIComponent(`Eden Designs Inquiry: ${service} — ${name}`);
  const body = encodeURIComponent(
    `Hi Eden Designs,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${service}\nBudget: ${budget}\n\nMessage:\n${message}\n`
  );

  feedbackEl.hidden = false;
  feedbackEl.className = "form-feedback info";
  feedbackEl.textContent =
    "Opening your email client with your pre-filled brief to edendesigns88@gmail.com. Click send in your mail app to complete delivery.";

  window.open(`mailto:edendesigns88@gmail.com?subject=${subject}&body=${body}`, "_blank");
});

// Scroll Reveal Observer
const revealElements = document.querySelectorAll(".reveal");

function revealVisibleAndAbove() {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      el.classList.add("visible");
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01 }
);

revealElements.forEach((el) => observer.observe(el));
window.addEventListener("scroll", revealVisibleAndAbove, { passive: true });
window.addEventListener("hashchange", revealVisibleAndAbove);
revealVisibleAndAbove();
