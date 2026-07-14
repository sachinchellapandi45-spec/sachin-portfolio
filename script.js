/* ============================================
   SACHIN PORTFOLIO — PREMIUM JAVASCRIPT
   Version: 3.0 | Futuristic Immersive Edition
   ============================================ */

'use strict';

// ============================================
// LOADING SCREEN
// ============================================
const loader = document.getElementById('loader');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initRevealAnimations();
  }, 2800);
});

document.body.style.overflow = 'hidden';

// ============================================
// CUSTOM CURSOR
// ============================================
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const mouseGlow = document.getElementById('mouseGlow');

let cursorX = 0, cursorY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;

  cursorDot.style.left = cursorX + 'px';
  cursorDot.style.top = cursorY + 'px';

  mouseGlow.style.left = cursorX + 'px';
  mouseGlow.style.top = cursorY + 'px';
});

// Smooth ring follow
function animateCursor() {
  ringX += (cursorX - ringX) * 0.12;
  ringY += (cursorY - ringY) * 0.12;

  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
const hoverables = document.querySelectorAll('a, button, .skill-card, .counter-card, .exp-card, .magnetic-btn');
hoverables.forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
});

// ============================================
// MAGNETIC BUTTONS
// ============================================
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    setTimeout(() => { btn.style.transition = ''; }, 500);
  });
});

// ============================================
// PARTICLE CANVAS
// ============================================
// Particle canvas disabled
const canvas = document.getElementById('particleCanvas');
if (canvas) canvas.style.display = 'none';

// ============================================
// NAVBAR
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ============================================
// ACTIVE NAV SECTION HIGHLIGHTING
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

function highlightActiveSection() {
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      navLinkEls.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightActiveSection, { passive: true });

// ============================================
// SCROLL PROGRESS
// ============================================
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  scrollProgress.style.width = scrolled + '%';
}, { passive: true });

// ============================================
// TYPING ANIMATION
// ============================================
const typingEl = document.getElementById('typingText');
const texts = [
  'Full Stack Developer',
  'Java Full Stack Developer',
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

function typeText() {
  const currentText = texts[textIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingEl.textContent = currentText.substring(0, charIndex);

  let typeSpeed = isDeleting ? 50 : 85;

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    typeSpeed = 400;
  }

  typingTimeout = setTimeout(typeText, typeSpeed);
}

// Start typing after loader
setTimeout(typeText, 3200);

// ============================================
// REVEAL ANIMATIONS ON SCROLL
// ============================================
function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseFloat(el.style.animationDelay || 0) * 1000;
        setTimeout(() => {
          el.classList.add('visible');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-fade').forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(el, target) {
  let current = 0;
  const increment = target / 80;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 18);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.counter-value').forEach(el => {
  counterObserver.observe(el);
});

// ============================================
// SKILL BAR ANIMATIONS
// ============================================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach((bar, i) => {
        const width = bar.dataset.width;
        setTimeout(() => {
          bar.style.width = width + '%';
        }, i * 120);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-category').forEach(cat => {
  skillObserver.observe(cat);
});

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// CONTACT FORM
// ============================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('contactSubmitBtn');
  const name = document.getElementById('formName').value;
  const email = document.getElementById('formEmail').value;
  const message = document.getElementById('formMessage').value;

  btn.querySelector('span').textContent = 'Sending... ✈';
  btn.disabled = true;

  // Simulate send & open mail client
  const mailtoLink = `mailto:sachinchellapandi45@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

  setTimeout(() => {
    window.location.href = mailtoLink;
    btn.querySelector('span').textContent = 'Message Sent! 🎉';
    btn.style.background = 'linear-gradient(135deg, #10f59e, #00d4ff)';
    contactForm.reset();

    setTimeout(() => {
      btn.querySelector('span').textContent = 'Send Message 🚀';
      btn.disabled = false;
      btn.style.background = '';
    }, 4000);
  }, 1200);
});

// ============================================
// DOWNLOAD RESUME (placeholder)
// ============================================
const downloadResume = document.getElementById('downloadResume');
downloadResume.addEventListener('click', (e) => {
  e.preventDefault();
  // Show toast notification
  showToast('📄 Resume will be available soon!');
});

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message) {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;

  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '6rem',
    right: '2rem',
    background: 'rgba(5,10,20,0.95)',
    border: '1px solid rgba(0,212,255,0.3)',
    borderRadius: '12px',
    padding: '0.9rem 1.5rem',
    color: '#f0f6ff',
    fontSize: '0.9rem',
    fontFamily: 'Space Grotesk, sans-serif',
    fontWeight: '500',
    zIndex: '9999',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(0,212,255,0.1)',
    transform: 'translateX(120%)',
    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
  });

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(0)';
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(120%)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ============================================
// PARALLAX HERO SCENE
// ============================================
const heroScene = document.querySelector('.hero-scene');

window.addEventListener('mousemove', (e) => {
  if (!heroScene) return;

  const x = (e.clientX / window.innerWidth - 0.5) * 15;
  const y = (e.clientY / window.innerHeight - 0.5) * 15;

  heroScene.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
  heroScene.style.transition = 'transform 0.1s ease';
});

// ============================================
// SMOOTH ANCHOR SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-height') || '72');
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ============================================
// DYNAMIC GRADIENT BACKGROUND (subtle shift)
// ============================================
let gradientAngle = 0;
const bgShiftEl = document.createElement('div');
bgShiftEl.style.cssText = `
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at 20% 50%, rgba(0,212,255,0.04) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 30%, rgba(168,85,247,0.04) 0%, transparent 60%);
  transition: opacity 0.5s ease;
`;
document.body.insertBefore(bgShiftEl, document.body.firstChild);

// Animated gradient background disabled

// ============================================
// HERO SECTION GLOW ON SCROLL
// ============================================
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge && scrollY < 500) {
    heroBadge.style.opacity = 1 - scrollY / 500;
  }
}, { passive: true });

// ============================================
// SKILL CARD GLOW ON HOVER (dynamic)
// ============================================
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

// ============================================
// TIMELINE ANIMATION
// ============================================
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateX(0)';
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.timeline-item').forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateX(30px)';
  item.style.transition = 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
  timelineObserver.observe(item);
});

// ============================================
// FLOATING CARDS INTERACTION
// ============================================
document.querySelectorAll('.floating-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.animation = 'none';
    card.style.transform = 'scale(1.05)';
    card.style.boxShadow = '0 16px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,212,255,0.3)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
    // Re-enable animation
    const animName = card.classList.contains('card-1') ? 'floatCard1' :
                     card.classList.contains('card-2') ? 'floatCard2' :
                     card.classList.contains('card-3') ? 'floatCard3' : 'floatCard4';
    card.style.animation = `${animName} 5s ease-in-out infinite`;
  });
});

// ============================================
// INTERSECTION OBSERVER STAGGER GROUPS
// ============================================
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll('.counter-card, .skill-card, .cs-placeholder, .contact-info-card, .exp-info-item');
      children.forEach((child, i) => {
        child.style.opacity = '0';
        child.style.transform = 'translateY(20px)';
        child.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
        setTimeout(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        }, i * 80 + 200);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-counters, .skills-grid, .cs-placeholder-grid, .contact-info-grid, .exp-info-card').forEach(el => {
  staggerObserver.observe(el);
});

// ============================================
// PERFORMANCE: LAZY LOAD IMAGES
// ============================================
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        imageObserver.unobserve(img);
      }
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));

// ============================================
// KEYBOARD ACCESSIBILITY
// ============================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  }
});

// ============================================
// INIT COMPLETE LOG
// ============================================
console.log(
  '%c C. SACHIN PORTFOLIO %c v3.0 ',
  'background: linear-gradient(135deg, #00d4ff, #a855f7); color: white; padding: 4px 8px; border-radius: 4px 0 0 4px; font-weight: bold;',
  'background: #050a14; color: #00d4ff; padding: 4px 8px; border-radius: 0 4px 4px 0; font-family: monospace;'
);
console.log('%c Java Full Stack Developer | Open to Work 🚀', 'color: #00f5d4; font-style: italic;');
