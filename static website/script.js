

(function () {
  'use strict';


  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const byId = id => document.getElementById(id);
  const log = (...args) => console.info('[scripts.js]', ...args);

  function getToastContainer() {
    let c = byId('toastContainer');
    if (!c) {
      c = document.createElement('div');
      c.id = 'toastContainer';
      c.setAttribute('aria-live', 'polite');
      c.style.position = 'fixed';
      c.style.right = '18px';
      c.style.bottom = '18px';
      c.style.zIndex = '12000';
      c.style.display = 'flex';
      c.style.flexDirection = 'column';
      c.style.gap = '10px';
      document.body.appendChild(c);
    }
    return c;
  }

  function showToast(message, type = 'info', timeout = 3500) {
    const container = getToastContainer();
    const el = document.createElement('div');
    el.className = 'oc-toast oc-toast-' + type;
    el.textContent = message;
    el.style.padding = '10px 14px';
    el.style.borderRadius = '8px';
    el.style.boxShadow = '0 6px 16px rgba(0,0,0,0.15)';
    el.style.color = '#fff';
    el.style.background = (type === 'success') ? '#2e7d32' : (type === 'error' ? '#b71c1c' : '#333');
    el.style.opacity = '0.99';
    container.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .35s, transform .35s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px) scale(.98)';
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
       
        if (container.childElementCount === 0 && container.parentNode) {
          container.parentNode.removeChild(container);
        }
      }, 400);
    }, timeout);
  }

  // remove previous inline errors for a form
  function clearFormErrors(form) {
    if (!form) return;
    $$('.form-error', form).forEach(e => e.remove());
    $$('input, textarea, select', form).forEach(i => i.removeAttribute('aria-invalid'));
  }

  function setFieldError(fieldEl, msg) {
    if (!fieldEl) return;
    fieldEl.setAttribute('aria-invalid', 'true');
   
    let err = fieldEl.parentElement.querySelector('.form-error');
    if (!err) {
      err = document.createElement('div');
      err.className = 'form-error';
      err.style.color = '#b71c1c';
      err.style.marginTop = '6px';
      err.style.fontSize = '0.95rem';
      fieldEl.parentElement.appendChild(err);
    }
    err.textContent = msg;
    fieldEl.focus();
  }


function openOrderForm(productName) {
  const modal = document.getElementById("orderModal");
  const productInput = document.getElementById("productName");

  productInput.value = productName;  
  modal.classList.add("active");
}


function closeOrderForm() {
  document.getElementById("orderModal").classList.remove("active");
}


function validateOrderForm() {
  const name = document.getElementById("customerName").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const postcode = document.getElementById("postcode").value.trim();
  const qty = document.getElementById("quantity").value;
  const terms = document.getElementById("acceptTerms").checked;

  if (name === "" || address === "" || postcode === "") {
    alert("Please fill all required fields.");
    return false;
  }

  if (!/^\d{4}$/.test(postcode)) {
    alert("Postcode must be 4 digits.");
    return false;
  }

  if (qty < 1 || qty > 10) {
    alert("Quantity must be between 1 and 10.");
    return false;
  }

  if (!terms) {
    alert("Please confirm this is a demo order.");
    return false;
  }

  alert("Order placed successfully! (Prototype)");
  closeOrderForm();
  return false; 
}


  // ---------- Contact form validation ----------
  function validateContactForm(e) {
  
    if (e && typeof e.preventDefault === 'function') e.preventDefault();

    const form = byId('contactForm');
    if (!form) {
      log('validateContactForm called but #contactForm not found');
      return false;
    }

    clearFormErrors(form);

    const name = (byId('name') || {}).value || '';
    const email = (byId('email') || {}).value || '';
    const phone = (byId('phone') || {}).value || '';
    const message = (byId('message') || {}).value || '';

 
    if (!name.trim()) {
      setFieldError(byId('name'), 'Please enter your full name.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setFieldError(byId('email'), 'Please enter a valid email address.');
      return false;
    }

    if (phone && phone.trim() && !/^\+?[0-9\-\s()]{7,20}$/.test(phone.trim())) {
      setFieldError(byId('phone'), 'Please enter a valid phone number (digits, spaces, + allowed).');
      return false;
    }

    if (!message.trim() || message.trim().length < 10) {
      setFieldError(byId('message'), 'Please write a message (at least 10 characters).');
      return false;
    }

    let feedback = byId('contactFeedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.id = 'contactFeedback';
      feedback.setAttribute('aria-live', 'polite');
      feedback.style.marginTop = '12px';
      feedback.style.padding = '10px';
      feedback.style.borderRadius = '6px';
      feedback.style.background = '#e8ffe8';
      feedback.style.border = '1px solid #67b567';
      form.appendChild(feedback);
    }
    feedback.textContent = 'Thanks — your message has been received (prototype).';
    showToast('Message sent (prototype).', 'success', 3000);

    // Keep prototype behaviour (do not submit)
    return false;
  }


  window.validateContactForm = validateContactForm;

  // ---------- Login validation ----------
  function validateLoginForm(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();

    const form = byId('loginForm');
    if (!form) {
      log('validateLoginForm called but #loginForm not found');
      return false;
    }

    clearFormErrors(form);

    const userEl = byId('loginUser');
    const passEl = byId('loginPass');
    const feedbackEl = byId('loginFeedback');

    const username = (userEl || {}).value || '';
    const password = (passEl || {}).value || '';

    if (!username.trim()) {
      setFieldError(userEl, 'Please enter your username.');
      return false;
    }
    if (!password.trim() || password.length < 4) {
      setFieldError(passEl, 'Please enter your password.');
      return false;
    }

 
    const DEMO_USER = 'admin';
    const DEMO_PASS = 'admin123';

    if (username === DEMO_USER && password === DEMO_PASS) {
      if (feedbackEl) {
        feedbackEl.style.display = 'block';
        feedbackEl.style.background = '#e8ffe8';
        feedbackEl.textContent = 'Login successful (demo). Redirecting...';
      }
      showToast('Login successful (demo).', 'success', 1600);

      setTimeout(() => {

        try { window.location.href = 'index.html'; } catch (err) { /* ignore */ }
      }, 900);
    } else {
      if (feedbackEl) {
        feedbackEl.style.display = 'block';
        feedbackEl.style.background = '#ffe8e8';
        feedbackEl.textContent = 'Invalid username or password.';
      }
      showToast('Invalid username/password', 'error', 2500);
    }

    return false; 

  window.validateLoginForm = validateLoginForm;



  document.addEventListener('DOMContentLoaded', () => {
    log('scripts.js init');

 
    const contactForm = byId('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', validateContactForm);
    }

    const loginForm = byId('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', validateLoginForm);
    }


    $$('input, textarea').forEach(i => {
      i.addEventListener('focus', () => i.classList.add('focus'));
      i.addEventListener('blur', () => i.classList.remove('focus'));
    });

    log('forms handlers attached where present');
  });


  window.showToast = showToast;

});