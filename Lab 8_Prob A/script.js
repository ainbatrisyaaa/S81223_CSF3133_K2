// Pantai Permai Resort — Interactive Scripts
document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Smooth scrolling & auto-closing mobile menu after tapping a nav link
  const navCollapseEl = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".site-navbar .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          event.preventDefault();
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      }

      // Close mobile navbar collapse if open
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight active nav link based on section currently on screen
  const sections = document.querySelectorAll("header[id], section[id]");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = "home";

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Pre-select room type when clicking a card's "Book" button or modal "Claim Offer"
  const roomSelect = document.getElementById("roomType");
  const specialRequest = document.getElementById("specialRequest");

  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  const claimOfferBtn = document.getElementById("claimOfferBtn");
  if (claimOfferBtn) {
    claimOfferBtn.addEventListener("click", () => {
      if (roomSelect) {
        roomSelect.value = "Sea View Deluxe";
      }
      if (specialRequest && !specialRequest.value.includes("PERMAI15")) {
        specialRequest.value = "Promo code: PERMAI15 (15% off Sea View Deluxe)";
      }
    });
  }

  // 5. Bootstrap custom validation & success alert for the Booking Enquiry form
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("formSuccessAlert");
  const dismissAlertBtn = document.getElementById("dismissAlertBtn");

  if (dismissAlertBtn && successAlert) {
    dismissAlertBtn.addEventListener("click", () => {
      successAlert.classList.add("d-none");
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        if (successAlert) {
          successAlert.classList.add("d-none");
        }
        return;
      }

      // Form is valid: show success alert and reset form state
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
});