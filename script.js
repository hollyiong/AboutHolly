/* ============================================================
   HOLLY IONG — LUXURY PORTFOLIO
   Vanilla JS. No dependencies.
============================================================ */

/* ---------- Toast ---------- */
const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

/* ---------- Nav scroll state ---------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

/* ---------- Mobile nav ---------- */
navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- IntersectionObserver reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => {
  revealObserver.observe(el);
});

/* ============================================================
   FILTERABLE GALLERY
============================================================ */

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !show);

      if (show) {
        card.classList.add("visible");
      }
    });
  });
});

/* ============================================================
   PROJECT DATA
   SWAP: update image URLs, video URLs, metrics, and copy.
============================================================ */

const projects = {
  funnel: {
    title: "Public-to-Private Funnel",
    category: "VIP Clienteling",
    description:
      "A synchronized RedNote and WeChat funnel that converted public attention into named client relationships and measurable CRM revenue.",
    images: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80&auto=format&fit=crop"
    ],
    video: "",
    metrics: [
      { value: "52%", label: "O2O conversion" },
      { value: "$265K", label: "Channel sales" },
      { value: "1,107", label: "Viewers to database" }
    ],
    caseStudy:
      "Built a team of 25 top sales associates and 24 XiaoHongShu KOS accounts from 0 to 1. Created 1,715 posts with 51K interactions and 1M+ views, converting 1,107 viewers into private WeCom/WeChat databases. 571 converted O2O — a 52% conversion rate — generating $265K. The mechanism was not a campaign; it was a daily coaching rhythm and a clear handoff standard between digital attention and floor conversation."
  },

  "vic-events": {
    title: "VIC Event Engine",
    category: "VIP Clienteling",
    description:
      "Exclusive clienteling events engineered from CRM data — identifying VICs by purchase history, booking cycles, and engagement levels.",
    images: [
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1400&q=80&auto=format&fit=crop"
    ],
    video:
      "https://assets.mixkit.co/videos/preview/mixkit-luxury-watch-close-up-34562-large.mp4",
    metrics: [
      { value: "34%", label: "Conversion" },
      { value: "$152K", label: "Revenue" },
      { value: "162", label: "High-value guests" }
    ],
    caseStudy:
      "Engineered five exclusive events using Salesforce to identify VICs based on purchasing history, booking cycles, and engagement levels. Generated $152K from 162 guests at a 34% conversion rate. Also orchestrated a La Mer in-store service launch with 1,000 personalised 1:1 messages, securing 37 appointments at 26% attendance and $21K in CRM sales."
  },

  productivity: {
    title: "Productivity Turnaround",
    category: "Flagship Operations",
    description:
      "A team of 30 across 33 luxury brands, lifted through vendor-funded incentive architecture and weekly performance analysis.",
    images: [
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80&auto=format&fit=crop"
    ],
    video: "",
    metrics: [
      { value: "+40%", label: "YoY productivity" },
      { value: "+24 pts", label: "Ahead of department" },
      { value: "16", label: "Incentive programmes" }
    ],
    caseStudy:
      "Designed and launched 16 vendor-funded incentive programmes with commission accelerators and SPIFFs prioritising high-margin brands and seasonal liabilities. Weekly brand sales analysis and individual performance reporting. Result: +40% YoY productivity, 24 points ahead of the beauty department."
  },

  sunglasses: {
    title: "Sunglasses #1 in Macau",
    category: "Visual Merchandising",
    description:
      "Competitive repositioning and assortment strategy that took the category to #1 in Macau and 33% of divisional sales.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80&auto=format&fit=crop"
    ],
    video: "",
    metrics: [
      { value: "#1", label: "Rank in Macau" },
      { value: "33%", label: "Divisional sales" },
      { value: "+86%", label: "Transactions" }
    ],
    caseStudy:
      "Identified a competitor's aggressive promotional strategy and proactively adjusted marketing and pricing. Partnered with merchandising on assortment, analysed sell-through by SKU, implemented daily sales targets and product-specific incentives. Secured 43% uplift in stock units on key high-margin SKUs before peak traffic. Result: +10% share, 29% of total Macau sunglasses sales, +86% transactions, +22% ticket spend, +60% UPT."
  },

  underperforming: {
    title: "Underperforming Classes Recovery",
    category: "Visual Merchandising",
    description:
      "SKU-level diagnosis and zoning reset that lifted the top four underperforming product classes by 36% and cold-zone sales by 13%.",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=80&auto=format&fit=crop"
    ],
    video: "",
    metrics: [
      { value: "+36%", label: "Top 4 classes" },
      { value: "+13%", label: "Cold zones" },
      { value: "$3.6M", label: "OTB managed" }
    ],
    caseStudy:
      "Conducted weekly sales analysis by SKU, consolidated competitor market intelligence, and shared insights with merchandising to inform buy strategy. Reorganised product zoning and back-of-house stock flow based on traffic pattern analysis. Result: +36% on top four underperforming classes, +13% in cold zones, and improved customer visibility of key categories."
  },

  "team-pipeline": {
    title: "Team Couture Pipeline",
    category: "Flagship Operations",
    description:
      "A coaching and talent system that produced global award winners, internal promotions, and 100% key-talent retention.",
    images: [
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1400&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1400&q=80&auto=format&fit=crop"
    ],
    video: "",
    metrics: [
      { value: "65%", label: "Internal fill rate" },
      { value: "100%", label: "Key-talent retention" },
      { value: "2", label: "Global Best Beauty Advisors" }
    ],
    caseStudy:
      "Implemented bi-weekly performance reviews, 9-box talent assessments, individual development plans with monthly catch-ups, and recognition programmes. Maintained 80% on-floor presence with at least one coaching per associate per day. Result: promoted one high-potential Team Leader to Product Sales Manager, achieved 65% internal fill rate, 100% key-talent retention, 2 Global Best Beauty Advisors, and 17% of 2025 Global Service Stars."
  }
};

/* ============================================================
   MODAL
============================================================ */

const modal = document.getElementById("projectModal");
const modalImages = document.getElementById("modalImages");
const modalDots = document.getElementById("modalDots");
const modalVideoWrap = document.getElementById("modalVideoWrap");
const modalVideo = document.getElementById("modalVideo");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalMetrics = document.getElementById("modalMetrics");
const modalCase = document.getElementById("modalCase");

const carouselPrev = document.getElementById("carouselPrev");
const carouselNext = document.getElementById("carouselNext");

let currentProject = null;
let currentImageIndex = 0;

function updateCarousel() {
  if (!currentProject) return;

  const images = modalImages.querySelectorAll("img");
  const dots = modalDots.querySelectorAll(".dot");

  images.forEach((img, index) => {
    img.classList.toggle("active", index === currentImageIndex);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentImageIndex);
  });

  const hasMultiple = currentProject.images.length > 1;
  carouselPrev.style.display = hasMultiple ? "" : "none";
  carouselNext.style.display = hasMultiple ? "" : "none";
}

function openModal(projectKey) {
  const project = projects[projectKey];
  if (!project) return;

  currentProject = project;
  currentImageIndex = 0;

  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;

  modalMetrics.innerHTML = project.metrics
    .map(
      (metric) => `
        <div class="modal-metric">
          <b>${metric.value}</b>
          <span>${metric.label}</span>
        </div>
      `
    )
    .join("");

  modalCase.textContent = project.caseStudy;

  modalImages.innerHTML = project.images
    .map(
      (src, index) => `
        <img src="${src}" alt="${project.title} visual ${index + 1}"
             class="${index === 0 ? "active" : ""}">
      `
    )
    .join("");

  modalDots.innerHTML = project.images
    .map(
      (_, index) => `
        <button class="dot ${index === 0 ? "active" : ""}"
                data-index="${index}"
                aria-label="Go to image ${index + 1}"></button>
      `
    )
    .join("");

  if (project.video) {
    modalVideoWrap.hidden = false;
    modalVideo.src = project.video;
  } else {
    modalVideoWrap.hidden = true;
    modalVideo.removeAttribute("src");
    modalVideo.load();
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");

  updateCarousel();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");

  modalVideo.pause();
  currentProject = null;
}

/* Open modal from cards */
cards.forEach((card) => {
  const open = () => openModal(card.dataset.modal);

  card.addEventListener("click", open);

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
});

/* Close modal */
modal.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

/* Carousel controls */
carouselPrev.addEventListener("click", () => {
  if (!currentProject) return;
  currentImageIndex =
    (currentImageIndex - 1 + currentProject.images.length) %
    currentProject.images.length;
  updateCarousel();
});

carouselNext.addEventListener("click", () => {
  if (!currentProject) return;
  currentImageIndex =
    (currentImageIndex + 1) % currentProject.images.length;
  updateCarousel();
});

modalDots.addEventListener("click", (event) => {
  const dot = event.target.closest(".dot");
  if (!dot || !currentProject) return;

  currentImageIndex = Number(dot.dataset.index);
  updateCarousel();
});

/* ============================================================
   REEL VIDEO CONTROLS
============================================================ */

document.querySelectorAll(".reel-item").forEach((item) => {
  const video = item.querySelector(".reel-video");
  const toggle = item.querySelector(".reel-toggle");

  if (!video || !toggle) return;

  toggle.addEventListener("click", () => {
    if (video.paused) {
      document.querySelectorAll(".reel-video").forEach((other) => {
        if (other !== video) other.pause();
      });
      video.play();
      toggle.textContent = "Pause";
    } else {
      video.pause();
      toggle.textContent = "Play";
    }
  });

  video.addEventListener("play", () => {
    toggle.textContent = "Pause";
  });

  video.addEventListener("pause", () => {
    toggle.textContent = "Play";
  });

  video.addEventListener("ended", () => {
    toggle.textContent = "Play";
  });
});

/* ============================================================
   COPY EMAIL
============================================================ */

const copyEmailButton = document.querySelector(".copy-email");

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const email = copyEmailButton.dataset.email;

    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied");
    } catch (error) {
      /* Fallback for older browsers */
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("Email copied");
    }
  });
}
