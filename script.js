document.addEventListener("DOMContentLoaded", () => {
  // 1. DOM Interaction: Mobile nav toggle + dynamic project filter
  const navToggleBtn = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");
  const filterStatus = document.querySelector("#filter-status");

  if (navToggleBtn && primaryNav) {
    navToggleBtn.addEventListener("click", () => {
      const isExpanded = navToggleBtn.getAttribute("aria-expanded") === "true";
      navToggleBtn.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("is-open", !isExpanded);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      let visibleCount = 0;
      projectItems.forEach((item) => {
        const matches =
          selectedCategory === "all" || item.dataset.category === selectedCategory;
        item.classList.toggle("is-hidden", !matches);
        if (matches) {
          visibleCount += 1;
        }
      });

      const label = selectedCategory === "all" ? "all" : selectedCategory;
      filterStatus.textContent = `Showing ${visibleCount} ${label} project${visibleCount === 1 ? "" : "s"}.`;
    });
  });

  // 2. Form Validation
  const contactForm = document.querySelector("#contact-form");
  const nameInput = document.querySelector("#name-input");
  const emailInput = document.querySelector("#email-input");
  const messageInput = document.querySelector("#message-input");
  const formFeedback = document.querySelector("#form-feedback");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.querySelector(`#${errorId}`);
    if (message) {
      inputEl.classList.add("has-error");
      inputEl.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
      }
      return false;
    }

    inputEl.classList.remove("has-error");
    inputEl.removeAttribute("aria-invalid");
    if (errorEl) {
      errorEl.textContent = "";
    }
    return true;
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      return setFieldError(nameInput, "name-error", "Please enter your name.");
    }
    return setFieldError(nameInput, "name-error", "");
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return setFieldError(emailInput, "email-error", "Please enter your email address.");
    }
    if (!emailPattern.test(value)) {
      return setFieldError(
        emailInput,
        "email-error",
        "Please enter a valid email address (e.g., name@example.com)."
      );
    }
    return setFieldError(emailInput, "email-error", "");
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      return setFieldError(messageInput, "message-error", "Please enter a message.");
    }
    return setFieldError(messageInput, "message-error", "");
  }

  nameInput.addEventListener("input", () => {
    validateName();
    formFeedback.textContent = "";
  });

  emailInput.addEventListener("input", () => {
    validateEmail();
    formFeedback.textContent = "";
  });

  messageInput.addEventListener("input", () => {
    validateMessage();
    formFeedback.textContent = "";
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      formFeedback.textContent = "";
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    formFeedback.textContent = `Thanks, ${nameInput.value.trim()} — your message is ready to send.`;
    contactForm.reset();
    [nameInput, emailInput, messageInput].forEach((el) => {
      el.classList.remove("has-error");
      el.removeAttribute("aria-invalid");
    });
  });

  // 3. API Fetch (Bonus) with error handling
  const apiOutput = document.querySelector("#api-output");
  const refreshFactBtn = document.querySelector("#refresh-fact-btn");

  async function loadRandomNumberFact() {
    apiOutput.textContent = "Loading a live fact...";
    const randomNum = Math.floor(Math.random() * 100) + 1;
    const endpoint = `https://numbersapi.com/${randomNum}/math?json`;

    try {
      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      const data = await response.json();
      if (!data || typeof data.text !== "string") {
        throw new Error("Unexpected response format");
      }
      apiOutput.textContent = data.text;
    } catch (error) {
      apiOutput.textContent =
        "Couldn't load a live fact right now. Check your connection or click 'New Fact' to try again.";
    }
  }

  refreshFactBtn.addEventListener("click", loadRandomNumberFact);
  loadRandomNumberFact();
});
