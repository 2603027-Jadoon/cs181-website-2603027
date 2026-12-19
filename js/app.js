/* ==========================================================================
   Royal Stitch - Main Application Script
   Handles theme persistence, mobile navigation, active nav state,
   dynamic JSON service gallery, and contact form validation.
   ========================================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initActiveNavLink();
  initMobileMenu();
  initThemeToggle();
  initServicesGallery();
  initContactForm();
});

/* 1. BOM Feature: Current Year in Footer */
const initCurrentYear = () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
};

/* 2. BOM Feature: Highlight Active Navigation Link */
const initActiveNavLink = () => {
  const currentPath = window.location.pathname;
  const fileName = currentPath.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-list a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === fileName) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
};

/* 3. Mobile Navigation Menu Toggle using classList.toggle() */
const initMobileMenu = () => {
  const menuBtn = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (!menuBtn || !primaryNav) {
    return;
  }

  menuBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "Close" : "Menu";
  });
};

/* 4. Dark Mode Toggle & localStorage Persistence */
const initThemeToggle = () => {
  const themeBtn = document.getElementById("theme-toggle");
  const storageKey = "royal-stitch-theme";

  const applyTheme = (mode) => {
    if (mode === "dark") {
      document.body.classList.add("dark");
      if (themeBtn) {
        themeBtn.textContent = "Light Mode";
        themeBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      document.body.classList.remove("dark");
      if (themeBtn) {
        themeBtn.textContent = "Dark Mode";
        themeBtn.setAttribute("aria-pressed", "false");
      }
    }
  };

  let savedTheme = "light";
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "dark" || stored === "light") {
      savedTheme = stored;
    }
  } catch (error) {
    savedTheme = "light";
  }

  applyTheme(savedTheme);

  if (!themeBtn) {
    return;
  }

  themeBtn.addEventListener("click", () => {
    const isDarkNow = document.body.classList.toggle("dark");
    const nextTheme = isDarkNow ? "dark" : "light";
    applyTheme(nextTheme);

    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch (error) {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  });
};

/* 5. Dynamic Services Gallery (fetch + async/await + createElement/append) */
const initServicesGallery = async () => {
  const grid = document.getElementById("services-grid");
  const searchInput = document.getElementById("service-search");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const resultsCount = document.getElementById("results-count");

  if (!grid) {
    return;
  }

  let allServices = [];
  let activeCategory = "All";
  let searchQuery = "";

  const createServiceCard = (service) => {
    const card = document.createElement("article");
    card.className = "service-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "card-image-wrap";

    const img = document.createElement("img");
    img.src = service.image;
    img.alt = service.alt || `${service.name} tailoring service`;
    img.loading = "lazy";
    imageWrap.append(img);

    const body = document.createElement("div");
    body.className = "card-body";

    const meta = document.createElement("div");
    meta.className = "card-meta";

    const catSpan = document.createElement("span");
    catSpan.textContent = service.category;

    const dotSpan = document.createElement("span");
    dotSpan.setAttribute("aria-hidden", "true");
    dotSpan.textContent = "·";

    const timeSpan = document.createElement("span");
    timeSpan.textContent = service.turnaround;

    meta.append(catSpan, dotSpan, timeSpan);

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = service.name;

    const desc = document.createElement("p");
    desc.className = "card-description";
    desc.textContent = service.description;

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const price = document.createElement("span");
    price.className = "card-price";
    price.textContent = service.priceLabel;

    const bookLink = document.createElement("a");
    bookLink.className = "card-link";
    bookLink.href = `contact.html?service=${encodeURIComponent(service.name)}`;
    bookLink.textContent = "Book fitting";

    footer.append(price, bookLink);
    body.append(meta, title, desc, footer);
    card.append(imageWrap, body);

    return card;
  };

  const renderServices = () => {
    grid.replaceChildren();

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredServices = allServices.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        normalizedQuery === "" ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });

    if (resultsCount) {
      const label = filteredServices.length === 1 ? "service" : "services";
      resultsCount.textContent = `Showing ${filteredServices.length} of ${allServices.length} tailoring ${label}`;
    }

    if (filteredServices.length === 0) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "status-box";

      const emptyMsg = document.createElement("p");
      emptyMsg.textContent = `No services matched "${searchQuery.trim()}" in ${activeCategory}. Try clearing your search or selecting All.`;
      emptyBox.append(emptyMsg);
      grid.append(emptyBox);
      return;
    }

    const cardNodes = filteredServices.map((service) => createServiceCard(service));
    grid.append(...cardNodes);
  };

  try {
    const response = await fetch("data/items.json");
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const data = await response.json();
    allServices = Array.isArray(data) ? data : [];
    renderServices();
  } catch (error) {
    if (resultsCount) {
      resultsCount.textContent = "Unable to load services right now.";
    }
    const errorBox = document.createElement("div");
    errorBox.className = "status-box";
    const errorMsg = document.createElement("p");
    errorMsg.textContent =
      "Could not load tailoring catalog. Please open this site via a local web server or GitHub Pages.";
    errorBox.append(errorMsg);
    grid.append(errorBox);
    return;
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      renderServices();
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.category || "All";
      activeCategory = selected;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderServices();
    });
  });
};

/* 6. Contact & Appointment Form Validation */
const initContactForm = () => {
  const form = document.getElementById("appointment-form");
  const feedback = document.getElementById("form-feedback");

  if (!form || !feedback) {
    return;
  }

  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const phoneInput = document.getElementById("customer-phone");
  const serviceSelect = document.getElementById("service-select");
  const messageInput = document.getElementById("customer-message");

  // Pre-select service if navigated from gallery card link
  const params = new URLSearchParams(window.location.search);
  const preselectedService = params.get("service");
  if (preselectedService && serviceSelect) {
    const matchingOption = Array.from(serviceSelect.options).find(
      (opt) => opt.value === preselectedService
    );
    if (matchingOption) {
      serviceSelect.value = preselectedService;
    }
  }

  const showFeedback = (type, message) => {
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = message;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const customerName = nameInput ? nameInput.value.trim() : "";
    const customerEmail = emailInput ? emailInput.value.trim() : "";
    const customerPhone = phoneInput ? phoneInput.value.trim() : "";
    const selectedService = serviceSelect ? serviceSelect.value.trim() : "";
    const customerMessage = messageInput ? messageInput.value.trim() : "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = customerPhone.replace(/\D/g, "");

    if (customerName.length < 2) {
      showFeedback("error", "Please enter your full name (at least 2 characters).");
      if (nameInput) nameInput.focus();
      return;
    }

    if (!emailPattern.test(customerEmail)) {
      showFeedback("error", "Please enter a valid email address.");
      if (emailInput) emailInput.focus();
      return;
    }

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      showFeedback(
        "error",
        "Please enter a valid phone number containing 7 to 15 digits."
      );
      if (phoneInput) phoneInput.focus();
      return;
    }

    if (selectedService === "") {
      showFeedback("error", "Please select a tailoring service from the list.");
      if (serviceSelect) serviceSelect.focus();
      return;
    }

    if (customerMessage.length < 10) {
      showFeedback(
        "error",
        "Please write a short message (at least 10 characters) describing your fitting needs."
      );
      if (messageInput) messageInput.focus();
      return;
    }

    showFeedback(
      "success",
      `Thank you, ${customerName}. Your appointment request for ${selectedService} has been recorded, and we will confirm your slot via ${customerPhone} or ${customerEmail}.`
    );

    form.reset();
  });
};
