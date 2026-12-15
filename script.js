/**
 * Bean & Brew — Shared Site Interactions
 * Handles mobile menu, footer year, newsletter validation, and contact form validation.
 */
(function () {
  'use strict';

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function initMobileNav() {
    const toggleBtn = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('primary-nav');
    if (!toggleBtn || !navLinks) return;

    function closeMenu() {
      navLinks.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!navLinks.contains(event.target) && !toggleBtn.contains(event.target)) {
        closeMenu();
      }
    });
  }

  function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    if (!form || !emailInput || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();

      feedback.className = 'form-feedback';

      if (!email) {
        feedback.textContent = 'Please enter your email address to subscribe.';
        feedback.classList.add('form-feedback--error');
        emailInput.focus();
        return;
      }

      if (!isValidEmail(email)) {
        feedback.textContent = 'Please enter a valid email address (e.g., name@domain.com).';
        feedback.classList.add('form-feedback--error');
        emailInput.focus();
        return;
      }

      feedback.textContent =
        'Thank you for subscribing! Weekly roast notes will arrive at ' + email + '.';
      feedback.classList.add('form-feedback--success');
      form.reset();

      if (window.BeanBrewCart && typeof window.BeanBrewCart.showToast === 'function') {
        window.BeanBrewCart.showToast('Subscribed to Bean & Brew Dispatch!');
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const feedbackEl = document.getElementById('contact-feedback');

    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorSubject = document.getElementById('error-subject');
    const errorMessage = document.getElementById('error-message');

    function setFieldError(input, errorEl, msg) {
      if (!input || !errorEl) return;
      errorEl.textContent = msg;
      if (msg) {
        input.classList.add('is-invalid');
      } else {
        input.classList.remove('is-invalid');
      }
    }

    function clearErrors() {
      setFieldError(nameInput, errorName, '');
      setFieldError(emailInput, errorEmail, '');
      setFieldError(subjectInput, errorSubject, '');
      setFieldError(messageInput, errorMessage, '');
      if (feedbackEl) {
        feedbackEl.className = 'form-feedback';
        feedbackEl.textContent = '';
      }
    }

    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
        const errId = 'error-' + input.name;
        const errEl = document.getElementById(errId);
        if (errEl) errEl.textContent = '';
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      let isValid = true;
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      if (name.length < 2) {
        setFieldError(nameInput, errorName, 'Please enter your full name (at least 2 characters).');
        isValid = false;
      }

      if (!email || !isValidEmail(email)) {
        setFieldError(emailInput, errorEmail, 'Please provide a valid email address.');
        isValid = false;
      }

      if (subject.length < 3) {
        setFieldError(subjectInput, errorSubject, 'Please enter a brief subject.');
        isValid = false;
      }

      if (message.length < 10) {
        setFieldError(messageInput, errorMessage, 'Please write a message of at least 10 characters.');
        isValid = false;
      }

      if (!isValid) {
        if (feedbackEl) {
          feedbackEl.textContent = 'Please fix the highlighted fields above before sending.';
          feedbackEl.classList.add('form-feedback--light-error');
        }
        return;
      }

      if (feedbackEl) {
        feedbackEl.textContent =
          'Thank you, ' + name + '! Your message has been received. Our team will reply to ' + email + ' shortly.';
        feedbackEl.classList.add('form-feedback--light-success');
      }

      form.reset();

      if (window.BeanBrewCart && typeof window.BeanBrewCart.showToast === 'function') {
        window.BeanBrewCart.showToast('Message sent to Bean & Brew!');
      }
    });
  }

  function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initNewsletterForm();
    initContactForm();
    updateFooterYear();
  });
})();
