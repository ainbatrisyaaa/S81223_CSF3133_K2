document.addEventListener("DOMContentLoaded", function () {
  /* ===================================================================
   * 1. INTERNAL BUTTONS THAT SWITCH BETWEEN PAGES (BOOTSTRAP TABS)
   * =================================================================== */
  const pageTriggers = document.querySelectorAll(".page-link-trigger");
  const navbarCollapse = document.getElementById("mainNav");

  pageTriggers.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      const targetTabId = this.getAttribute("data-target-tab");
      const tabButton = document.getElementById(targetTabId);

      if (tabButton) {
        const bsTab = new bootstrap.Tab(tabButton);
        bsTab.show();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      // Close mobile navbar if open
      if (navbarCollapse.classList.contains("show")) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });

  /* ===================================================================
   * 2. LIVE KEYWORD SEARCH ON SERVICES PAGE
   * =================================================================== */
  const searchInput = document.getElementById("serviceSearchInput");
  const serviceBoxes = document.querySelectorAll(".service-box");

  if (searchInput) {
    searchInput.addEventListener("keyup", function () {
      const query = this.value.toLowerCase();
      serviceBoxes.forEach((box) => {
        const text = box.textContent.toLowerCase();
        box.classList.toggle("d-none", !text.includes(query));
      });
    });
  }

  /* ===================================================================
   * 3. INTERACTIVE OFFCANVAS IT COST ESTIMATOR
   * =================================================================== */
  const estService = document.getElementById("estService");
  const estTeamRange = document.getElementById("estTeamRange");
  const teamSizeLabel = document.getElementById("teamSizeLabel");
  const estimatedTotal = document.getElementById("estimatedTotal");

  function updateEstimate() {
    const basePrice = parseInt(estService.value, 10);
    const teamSize = parseInt(estTeamRange.value, 10);
    teamSizeLabel.textContent = teamSize;

    const total = basePrice + teamSize * 20;
    estimatedTotal.textContent = "$" + total.toLocaleString();
  }

  if (estService && estTeamRange) {
    estService.addEventListener("change", updateEstimate);
    estTeamRange.addEventListener("input", updateEstimate);
  }

  /* ===================================================================
   * 4. W3SCHOOLS FORM VALIDATION + BOOTSTRAP TOAST CONFIRMATION
   * =================================================================== */
  const inquiryForm = document.getElementById("customerInquiryForm");
  const submitToastEl = document.getElementById("submitToast");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!inquiryForm.checkValidity()) {
        inquiryForm.classList.add("was-validated");
      } else {
        const toast = new bootstrap.Toast(submitToastEl);
        toast.show();
        inquiryForm.reset();
        inquiryForm.classList.remove("was-validated");
      }
    });
  }
});