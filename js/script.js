/**
 * LUMÉRA — The Art of Skincare.
 * Vanilla JavaScript for navigation, scroll animations, product modal,
 * and frontend contact form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const siteHeader = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapseEl = document.getElementById('navbarNav');

  // -------------------------------------------------------------------------
  // 1. Sticky Header Elevation on Scroll
  // -------------------------------------------------------------------------
  const updateHeaderOnScroll = () => {
    if (!siteHeader) return;
    if (window.scrollY > 24) {
      siteHeader.classList.add('is-scrolled');
    } else {
      siteHeader.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  // -------------------------------------------------------------------------
  // 2. Smooth Internal Navigation & Auto-Close Mobile Menu
  // -------------------------------------------------------------------------
  document.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      const hashIndex = href.indexOf('#');
      if (hashIndex !== -1) {
        const targetId = href.slice(hashIndex);
        if (targetId.length > 1) {
          const targetSection = document.querySelector(targetId);
          if (targetSection) {
            event.preventDefault();
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }

      // Close Bootstrap collapse menu on mobile screens after selection
      if (navbarCollapseEl && navbarCollapseEl.classList.contains('show') && window.bootstrap) {
        const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  // -------------------------------------------------------------------------
  // 3. Scroll-Reveal Animations via IntersectionObserver
  // -------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // -------------------------------------------------------------------------
  // 4. Interactive Product Details Modal
  // -------------------------------------------------------------------------
  const productModalEl = document.getElementById('productModal');
  const productDetailButtons = document.querySelectorAll('.product-detail-btn');
  const modalStepEl = document.getElementById('productModalStep');
  const modalTitleEl = document.getElementById('productModalTitle');
  const modalPriceEl = document.getElementById('productModalPrice');
  const modalSummaryEl = document.getElementById('productModalSummary');
  const modalRoutineEl = document.getElementById('productModalRoutine');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  const contactSubjectInput = document.getElementById('contactSubject');

  let activeProductName = '';

  if (productModalEl && window.bootstrap) {
    const productModal = new bootstrap.Modal(productModalEl);

    productDetailButtons.forEach((button) => {
      button.addEventListener('click', () => {
        activeProductName = button.getAttribute('data-product-name') || '';
        if (modalStepEl) modalStepEl.textContent = button.getAttribute('data-product-step') || '';
        if (modalTitleEl) modalTitleEl.textContent = activeProductName;
        if (modalPriceEl) modalPriceEl.textContent = button.getAttribute('data-product-price') || '';
        if (modalSummaryEl) modalSummaryEl.textContent = button.getAttribute('data-product-summary') || '';
        if (modalRoutineEl) modalRoutineEl.textContent = button.getAttribute('data-product-routine') || '';

        productModal.show();
      });
    });

    if (modalInquireBtn) {
      modalInquireBtn.addEventListener('click', () => {
        productModal.hide();
        if (contactSubjectInput && activeProductName) {
          contactSubjectInput.value = `Inquiry: ${activeProductName}`;
        }
      });
    }
  }

  // -------------------------------------------------------------------------
  // 5. Contact Form Frontend Validation & Demonstration Success State
  // -------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const successAlert = document.getElementById('contactSuccessAlert');

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const messageInput = document.getElementById('contactMessage');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setFieldValidity = (inputEl, isValid) => {
    if (!inputEl) return false;
    if (isValid) {
      inputEl.classList.remove('is-invalid');
      inputEl.classList.add('is-valid');
      inputEl.setAttribute('aria-invalid', 'false');
    } else {
      inputEl.classList.remove('is-valid');
      inputEl.classList.add('is-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
    }
    return isValid;
  };

  const validateForm = () => {
    const isNameValid = setFieldValidity(nameInput, nameInput.value.trim().length >= 2);
    const isEmailValid = setFieldValidity(emailInput, emailPattern.test(emailInput.value.trim()));
    const isSubjectValid = setFieldValidity(subjectInput, subjectInput.value.trim().length >= 3);
    const isMessageValid = setFieldValidity(messageInput, messageInput.value.trim().length >= 10);

    return isNameValid && isEmailValid && isSubjectValid && isMessageValid;
  };

  if (contactForm) {
    // Live validation feedback on blur/input after initial interaction
    [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
      if (!field) return;
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid') || field.classList.contains('is-valid')) {
          validateForm();
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (successAlert) {
        successAlert.classList.add('d-none');
      }

      if (validateForm()) {
        if (successAlert) {
          successAlert.classList.remove('d-none');
        }
        contactForm.reset();
        [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
          if (field) {
            field.classList.remove('is-valid', 'is-invalid');
            field.removeAttribute('aria-invalid');
          }
        });
      }
    });
  }
});
