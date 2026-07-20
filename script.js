/* =============================================
   NGARJUN'S CHAUHAN ELECTRICAL — JAVASCRIPT
   ============================================= */

// ---- YEAR IN FOOTER ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- MOBILE NAV TOGGLE ----
const navToggle = document.getElementById('nav-toggle');
const mainNav   = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close nav when a link is clicked (mobile)
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---- BACK TO TOP BUTTON ----
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

// ---- SCROLL ANIMATIONS (lightweight AOS alternative) ----
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

initScrollAnimations();

// ---- ACTIVE NAV LINK ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.main-nav a');

function updateActiveNav() {
  const scrollY = window.scrollY + 80;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--amber)';
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ---- CONTACT FORM SUBMIT ----
function handleFormSubmit() {
  const name    = document.getElementById('name').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  // Simple validation
  if (!name || !phone || !service) {
    showFormError('Please fill in your name, phone, and select a service.');
    return;
  }

  const btn = document.getElementById('send-btn');
  btn.disabled  = true;
  btn.textContent = '⏳ Sending...';

  // Simulate network delay (replace with real backend/email service)
  setTimeout(() => {
    btn.style.display = 'none';
    const success = document.getElementById('form-success');
    success.style.display = 'block';

    // Clear form
    document.getElementById('name').value    = '';
    document.getElementById('phone').value   = '';
    document.getElementById('service').value = '';
    document.getElementById('message').value = '';

    // Log to console (owner can connect to WhatsApp API / EmailJS etc.)
    console.log('New enquiry:', { name, phone, service, message });
  }, 1200);
}

function showFormError(msg) {
  let err = document.getElementById('form-error');
  if (!err) {
    err = document.createElement('div');
    err.id = 'form-error';
    err.style.cssText = 'color:#f87171;font-size:.9rem;background:rgba(248,113,113,.1);border:1px solid rgba(248,113,113,.3);border-radius:6px;padding:10px 14px;';
    document.getElementById('send-btn').insertAdjacentElement('beforebegin', err);
  }
  err.textContent = msg;
  setTimeout(() => { if (err) err.remove(); }, 4000);
}

// ---- FAN BLADE SPIN ON HOVER (hero illustration) ----
const heroIllustration = document.querySelector('.hero-illustration');
if (heroIllustration) {
  heroIllustration.addEventListener('mouseenter', () => {
    heroIllustration.style.animationPlayState = 'paused';
    const blades = heroIllustration.querySelectorAll('ellipse');
    blades.forEach(b => {
      b.style.transition = 'transform 0.5s ease';
    });
  });
  heroIllustration.addEventListener('mouseleave', () => {
    heroIllustration.style.animationPlayState = 'running';
  });
}

// ---- HEADER SHRINK ON SCROLL ----
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
  } else {
    header.style.boxShadow = '';
  }
}, { passive: true });

// ---- SMOOTH SCROLL POLYFILL FOR SAFARI ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- PRODUCT CARD CLICK RIPPLE ----
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(245,168,0,0.25);
      transform:scale(0);
      animation:ripple-anim 0.5s ease-out forwards;
      width:80px;height:80px;
      left:50%;top:50%;
      margin-left:-40px;margin-top:-40px;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Inject ripple animation
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple-anim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(style);
