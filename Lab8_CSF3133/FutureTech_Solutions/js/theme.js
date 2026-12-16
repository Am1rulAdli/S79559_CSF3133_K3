/* ==========================================================================
   FutureTech Solutions — Interactive Theme Script (js/theme.js)
   Handles navbar scroll state, dark/light theme toggle, service category
   filtering, service detail modals, contact form validation, and back-to-top.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initThemeToggle();
  initBackToTop();
  initServiceFilters();
  initServiceModal();
  initContactFormValidation();
});

/**
 * 1. Add elevation shadow to navbar once the user scrolls down.
 */
function initNavbarScroll() {
  const navbar = document.querySelector(".ft-navbar");
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll);
  onScroll();
}

/**
 * 2. Light / Dark theme switcher persisted via localStorage.
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  const savedTheme = localStorage.getItem("ft-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("ft-dark-mode");
  }

  const updateIcon = () => {
    if (!toggleBtn) return;
    const isDark = document.body.classList.contains("ft-dark-mode");
    toggleBtn.innerHTML = isDark
      ? '<i class="bi bi-sun-fill"></i>'
      : '<i class="bi bi-moon-stars-fill"></i>';
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  };

  updateIcon();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("ft-dark-mode");
      const isDark = document.body.classList.contains("ft-dark-mode");
      localStorage.setItem("ft-theme", isDark ? "dark" : "light");
      updateIcon();
    });
  }
}

/**
 * 3. Smooth back-to-top floating button visibility & click handler.
 */
function initBackToTop() {
  const backBtn = document.getElementById("backToTopBtn");
  if (!backBtn) return;

  window.addEventListener("scroll", () => {
    backBtn.style.display = window.scrollY > 300 ? "inline-flex" : "none";
  });

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/**
 * 4. Interactive service category filter on services.html.
 */
function initServiceFilters() {
  const filterButtons = document.querySelectorAll(".ft-filter-btn");
  const serviceItems = document.querySelectorAll(".service-item");
  if (!filterButtons.length || !serviceItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active pill state
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");

      serviceItems.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
          card.classList.remove("d-none");
        } else {
          card.classList.add("d-none");
        }
      });
    });
  });
}

/**
 * 5. Populate Bootstrap Modal dynamically when clicking "Learn More" on a service.
 */
function initServiceModal() {
  const modalEl = document.getElementById("serviceDetailModal");
  if (!modalEl) return;

  modalEl.addEventListener("show.bs.modal", (event) => {
    const triggerBtn = event.relatedTarget;
    if (!triggerBtn) return;

    const title = triggerBtn.getAttribute("data-title");
    const summary = triggerBtn.getAttribute("data-summary");
    const deliverables = triggerBtn.getAttribute("data-deliverables");
    const timeline = triggerBtn.getAttribute("data-timeline");

    modalEl.querySelector("#modalServiceTitle").textContent = title;
    modalEl.querySelector("#modalServiceSummary").textContent = summary;
    modalEl.querySelector("#modalServiceTimeline").textContent = timeline;

    const listEl = modalEl.querySelector("#modalServiceDeliverables");
    listEl.innerHTML = "";
    if (deliverables) {
      deliverables.split("|").forEach((item) => {
        const li = document.createElement("li");
        li.className = "mb-1";
        li.textContent = item.trim();
        listEl.appendChild(li);
      });
    }
  });
}

/**
 * 6. Real-time Bootstrap form validation & confirmation feedback on contact.html.
 */
function initContactFormValidation() {
  const form = document.getElementById("inquiryForm");
  if (!form) return;

  const successAlert = document.getElementById("formSuccessAlert");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    let isValid = true;
    const requiredFields = form.querySelectorAll("[required]");

    requiredFields.forEach((field) => {
      if (!field.checkValidity()) {
        field.classList.add("is-invalid");
        field.classList.remove("is-valid");
        isValid = false;
      } else {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
      }
    });

    if (isValid) {
      const userName = document.getElementById("fullName").value.trim();
      if (successAlert) {
        successAlert.querySelector("#submittedName").textContent = userName || "there";
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
      requiredFields.forEach((f) => f.classList.remove("is-valid", "is-invalid"));
    }
  });
}
