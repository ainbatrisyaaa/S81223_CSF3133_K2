(() => {
  "use strict";

  const cart = [];

  const badgeEl = document.getElementById("cart-badge");
  const itemsContainerEl = document.getElementById("cart-items-container");
  const totalEl = document.getElementById("cart-total");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("cart-toast-message");
  const contactForm = document.getElementById("contactForm");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2200 }) : null;

  const formatRM = (amount) => `RM ${amount.toFixed(2)}`;

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (badgeEl) badgeEl.textContent = String(totalQty);
    if (totalEl) totalEl.textContent = formatRM(totalPrice);

    if (!itemsContainerEl) return;

    if (cart.length === 0) {
      itemsContainerEl.innerHTML = '<p class="text-muted mb-0">Your cart is currently empty.</p>';
      return;
    }

    const list = document.createElement("ul");
    list.className = "list-group list-group-flush";

    cart.forEach((item) => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center px-0";
      li.innerHTML = `
        <div>
          <div class="fw-semibold">${item.name}</div>
          <small class="text-muted">${formatRM(item.price)} &times; ${item.qty}</small>
        </div>
        <span class="fw-semibold">${formatRM(item.price * item.qty)}</span>
      `;
      list.appendChild(li);
    });

    itemsContainerEl.innerHTML = "";
    itemsContainerEl.appendChild(list);
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = Number.parseFloat(btn.dataset.price);
      if (!name || Number.isNaN(price)) return;

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toast && toastMessageEl) {
        toastMessageEl.textContent = `Added "${name}" (${formatRM(price)}) to cart.`;
        toast.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => {
        l.classList.remove("active");
        l.removeAttribute("aria-current");
      });
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (toast && toastMessageEl) {
        toastMessageEl.textContent = "Thanks! Your message has been sent.";
        toast.show();
      }
      contactForm.reset();
    });
  }

  renderCart();
})();