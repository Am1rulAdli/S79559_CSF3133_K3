/* ==========================================================================
   Pantai Permai Resort — Interactive Script (js/theme.js)
   CSF3133 Additional Lab Exercise 8 — Problem A
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  setFooterYear();
  initNavCollapseOnTap();
  initScrollSpyNav();
  initRoomBookButtons();
  initBookingFormValidation();
});

/**
 * 1. Automatically populate the current year in the footer copyright line.
 */
function setFooterYear() {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * 2. Close the mobile navigation menu automatically after tapping a link.
 */
function initNavCollapseOnTap() {
  const navCollapse = document.getElementById("resortNavMenu");
  if (!navCollapse) return;

  const navLinks = navCollapse.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });
}

/**
 * 3. Highlight the active navigation link matching the section on screen.
 */
function initScrollSpyNav() {
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll("#resortNavMenu .nav-link");

  const updateActiveLink = () => {
    let currentId = "home";
    const scrollPos = window.scrollY + 120;

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentId) {
        link.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();
}

/**
 * 4. Clicking a room's "Book" button pre-selects that room in the enquiry form.
 */
function initRoomBookButtons() {
  const bookButtons = document.querySelectorAll(".btn-book-room");
  const roomSelect = document.getElementById("roomType");
  if (!bookButtons.length || !roomSelect) return;

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.getAttribute("data-room");
      if (chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });
}

/**
 * 5. Bootstrap 5 needs-validation handler for the Booking Enquiry form.
 */
function initBookingFormValidation() {
  const form = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      if (successAlert) {
        successAlert.classList.add("d-none");
      }
      return;
    }

    // Valid submission: display confirmation alert and reset form
    const guestName = document.getElementById("guestName").value.trim();
    const chosenRoom = document.getElementById("roomType").value;
    if (successAlert) {
      successAlert.textContent =
        "Thank you, " +
        guestName +
        "! Your enquiry for the " +
        chosenRoom +
        " has been received. Our reception team will reply shortly.";
      successAlert.classList.remove("d-none");
    }

    form.reset();
    form.classList.remove("was-validated");
  });
}
