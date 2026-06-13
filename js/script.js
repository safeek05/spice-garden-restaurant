/**
 * Spice Garden — Premium Indian Restaurant
 * Main JavaScript File
 */

(function () {
  'use strict';

  /* ============================================================
     DOM ELEMENT REFERENCES
     ============================================================ */
  const loader = document.getElementById('loader');
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');
  const backToTop = document.getElementById('backToTop');
  const revealElements = document.querySelectorAll('.reveal');
  const menuTabs = document.querySelectorAll('.menu__tab');
  const menuPanels = document.querySelectorAll('.menu__panel');
  const reservationForm = document.getElementById('reservationForm');
  const newsletterForm = document.getElementById('newsletterForm');
  const dateInput = document.getElementById('date');

  /* ============================================================
     PAGE LOADER
     Hide loader once page and critical assets are ready
     ============================================================ */
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }

  window.addEventListener('load', () => {
    setTimeout(hideLoader, 800);
  });

  // Fallback: hide loader after 3 seconds regardless
  setTimeout(hideLoader, 3000);

  /* ============================================================
     STICKY HEADER
     Add background and shadow on scroll
     ============================================================ */
  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 60);
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ============================================================
     MOBILE HAMBURGER MENU
     Toggle navigation drawer on mobile devices
     ============================================================ */
  function toggleMobileMenu() {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close menu when a nav link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('active') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  /* ============================================================
     ACTIVE NAV LINK ON SCROLL
     Highlight the current section in the navigation
     ============================================================ */
  const sections = document.querySelectorAll('section[id]');

  function setActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });

  /* ============================================================
     SCROLL REVEAL ANIMATIONS
     Fade in elements as they enter the viewport
     ============================================================ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ============================================================
     BACK TO TOP BUTTON
     Show/hide based on scroll position
     ============================================================ */
  function handleBackToTop() {
    if (!backToTop) return;
    const show = window.scrollY > 500;
    backToTop.classList.toggle('visible', show);
    backToTop.hidden = !show;
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     MENU TABS
     Switch between menu categories
     ============================================================ */
  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      // Update tab states
      menuTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Update panel visibility
      menuPanels.forEach((panel) => {
        panel.classList.remove('active');
        if (panel.id === category) {
          panel.classList.add('active');
          // Re-trigger reveal animation for items in new panel
          panel.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
            revealObserver.observe(el);
          });
        }
      });
    });
  });

  /* ============================================================
     RESERVATION FORM VALIDATION & SUBMISSION
     Client-side validation with user feedback
     ============================================================ */
  if (dateInput) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  function validateField(field) {
    const errorEl = document.getElementById(`${field.id}Error`);
    let isValid = true;
    let message = '';

    // Remove previous error state
    field.classList.remove('error');
    if (errorEl) errorEl.textContent = '';

    if (field.hasAttribute('required') && !field.value.trim()) {
      isValid = false;
      message = 'This field is required.';
    } else if (field.id === 'phone') {
      const phonePattern = /^[\+]?[\d\s\-()]{10,15}$/;
      if (!phonePattern.test(field.value.trim())) {
        isValid = false;
        message = 'Please enter a valid phone number.';
      }
    } else if (field.id === 'name' && field.value.trim().length < 2) {
      isValid = false;
      message = 'Name must be at least 2 characters.';
    } else if (field.id === 'date') {
      const selected = new Date(field.value);
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      if (selected < now) {
        isValid = false;
        message = 'Please select a future date.';
      }
    }

    if (!isValid) {
      field.classList.add('error');
      if (errorEl) errorEl.textContent = message;
    }

    return isValid;
  }

  if (reservationForm) {
    const formFields = reservationForm.querySelectorAll('input, select');

    // Validate on blur
    formFields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
    });

    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      formFields.forEach((field) => {
        if (!validateField(field)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) return;

      // Show success message
      const successEl = document.getElementById('formSuccess');
      if (successEl) {
        successEl.hidden = false;
        reservationForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
          successEl.hidden = true;
        }, 5000);
      }

      // Scroll to success message
      successEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ============================================================
     NEWSLETTER FORM
     Simple email subscription handler
     ============================================================ */
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        emailInput.value = '';
        // Brief visual feedback via button
        const btn = newsletterForm.querySelector('button');
        if (btn) {
          const originalHTML = btn.innerHTML;
          btn.innerHTML = '&#10003;';
          btn.style.background = '#059669';
          setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
          }, 2000);
        }
      }
    });
  }

  /* ============================================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     Enhanced smooth scrolling with offset for fixed header
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const headerOffset = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-height')
      ) || 72;

      const targetPosition =
        targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });

})();
