/* ==========================================================================
   TechZone Gadget Store — Interactive Cart & Form Script (js/store.js)
   CSF3133 Additional Lab Exercise 8 — Problem B (Part 2)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const cartItems = [];

  const cartBadge = document.getElementById("cartCount");
  const cartList = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  /**
   * Render the cart badge count, modal item list, and formatted RM total.
   */
  function renderCart() {
    if (cartBadge) {
      cartBadge.textContent = String(cartItems.length);
    }

    if (!cartList || !cartTotalEl) return;

    if (cartItems.length === 0) {
      cartList.innerHTML =
        '<li class="list-group-item text-muted text-center py-3">Your cart is currently empty.</li>';
      cartTotalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cartList.innerHTML = "";

    cartItems.forEach((item, index) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML =
        "<span>" +
        item.name +
        "</span>" +
        '<span class="d-flex align-items-center gap-2">' +
        "<strong>RM " +
        item.price.toFixed(2) +
        "</strong>" +
        '<button type="button" class="btn btn-sm btn-outline-danger remove-item-btn" data-index="' +
        index +
        '" aria-label="Remove item">&times;</button>' +
        "</span>";
      cartList.appendChild(li);
    });

    cartTotalEl.textContent = "RM " + total.toFixed(2);

    // Attach remove handlers for individual cart rows
    cartList.querySelectorAll(".remove-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index"));
        cartItems.splice(idx, 1);
        renderCart();
      });
    });
  }

  // Handle "Add to Cart" clicks on product cards
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      cartItems.push({ name: name, price: price });
      renderCart();

      if (cartToast && toastBody) {
        toastBody.textContent = name + " (RM " + price.toFixed(2) + ") added to your cart.";
        cartToast.show();
      }
    });
  });

  // Clear all items from cart
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cartItems.length = 0;
      renderCart();
    });
  }

  // Update active nav link when clicked
  const navLinks = document.querySelectorAll("#menu .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Contact form validation and confirmation alert
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactSuccessAlert");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      if (contactAlert) {
        contactAlert.classList.remove("d-none");
      }
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }

  renderCart();
});
