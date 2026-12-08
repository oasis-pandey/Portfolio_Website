// Mobile navigation toggle
const menuToggle = document.querySelector('.menu-toggle');
const navWrap = document.getElementById('nav-wrap');

if (menuToggle && navWrap) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navWrap.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navWrap.classList.contains('open')) {
      navWrap.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });
}

// Project category filter (projects.html)
const filterButtons = document.querySelectorAll('.filter-btn');
const dossiers = document.querySelectorAll('.dossier[data-category]');

if (filterButtons.length > 0 && dossiers.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      dossiers.forEach((card) => {
        const match = selected === 'all' || card.dataset.category === selected;
        card.hidden = !match;
      });
    });
  });
}

// Copy email helper (contact.html)
const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'oasispandey2026@gmail.com';
    const original = copyEmailBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = original;
      }, 2200);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });
}

// Contact form handling with EmailJS (contact.html)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  const EMAILJS_PUBLIC_KEY = '_z_CUrvnpbrvDDQiC';
  const EMAILJS_SERVICE_ID = 'service_yzsw3ad';
  const EMAILJS_TEMPLATE_ID = 'template_iijiiul';

  let emailJsReady = false;
  if (typeof emailjs !== 'undefined') {
    try {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      emailJsReady = true;
    } catch (err) {
      console.error('EmailJS init failed:', err);
    }
  }

  const showStatus = (message, isSuccess) => {
    formStatus.textContent = message;
    formStatus.className = `form-status ${isSuccess ? 'success' : 'error'}`;
    formStatus.hidden = false;
  };

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const project = document.getElementById('contact-project').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showStatus('Please fill in your name, email address, and message.', false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('Please enter a valid email address.', false);
      return;
    }

    if (!emailJsReady) {
      showStatus(
        'The form service is offline right now. Please email oasispandey2026@gmail.com directly.',
        false
      );
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending message...';
    submitBtn.disabled = true;

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          project: project || 'General inquiry',
          message,
          to_name: 'Oasis Pandey',
        },
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        showStatus('Message sent. Thanks for reaching out—I will reply shortly.', true);
        contactForm.reset();
      })
      .catch(() => {
        showStatus(
          'Unable to send right now. Please email oasispandey2026@gmail.com directly.',
          false
        );
      })
      .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      });
  });
}
