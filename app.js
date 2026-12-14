/**
 * NAGA MANOHAR YERUBANDI - PORTFOLIO INTERACTION ENGINE
 * Premium Cyberpunk Futuristic + Clean Recruiter UX
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initParticleCanvas();
  initTypingEffect();
  initNavigation();
  initSkillFiltering();
  initProjectModals();
  initContactForm();
  initResumeModal();
  initScrollAnimations();
  initClipboardUtils();
});

/* ==========================================================================
   0. THEME SWITCHER (DARK / LIGHT MODE)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const storedTheme = localStorage.getItem('manohar_theme') || 'dark';

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (toggleBtn) {
        toggleBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
        toggleBtn.setAttribute('title', 'Switch to Dark Mode');
        toggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (toggleBtn) {
        toggleBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
        toggleBtn.setAttribute('title', 'Switch to Light Mode');
        toggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
      }
    }
  }

  applyTheme(storedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('manohar_theme', newTheme);
      showToast(`Switched to ${newTheme === 'light' ? 'Light' : 'Dark'} Mode`);
    });
  }
}

/* ==========================================================================
   1. BACKGROUND PARTICLE CANVAS (Cyber Constellation)
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  // Adjust particle count based on screen width for performance
  const particleCount = width < 768 ? 28 : 65;
  const particles = [];
  const maxDistance = 120;

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 1.8 + 0.8;
      // Soft electric cyan & blue tints
      this.isPrimary = Math.random() > 0.4;
      this.alpha = Math.random() * 0.4 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      else if (this.x > width) this.x = 0;

      if (this.y < 0) this.y = height;
      else if (this.y > height) this.y = 0;
    }

    draw() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const particleColor = isLight
        ? (this.isPrimary ? 'rgba(2, 132, 199, ' : 'rgba(37, 99, 235, ')
        : (this.isPrimary ? 'rgba(0, 240, 255, ' : 'rgba(59, 130, 246, ');
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = particleColor + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  let animationFrameId;
  let isTabActive = true;

  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isTabActive) render();
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function render() {
    if (!isTabActive) return;

    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.update();
      p.draw();

      // Connect near neighbors
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const isLight = document.documentElement.getAttribute('data-theme') === 'light';
          const edgeAlpha = (1 - dist / maxDistance) * (isLight ? 0.14 : 0.16);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = isLight
            ? `rgba(37, 99, 235, ${edgeAlpha})`
            : `rgba(0, 240, 255, ${edgeAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   2. TYPING ANIMATION (Hero Section)
   ========================================================================== */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-element');
  if (!typingElement) return;

  const roles = [
    'Aspiring Full Stack Developer',
    'Python Developer',
    'Problem Solver',
    'Web Developer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at end of word
      typingSpeed = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 450;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   3. STICKY NAVBAR & ACTIVE LINK TRACKING
   ========================================================================== */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Sticky style on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    let currentSectionId = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24 && sections.length) {
      currentSectionId = sections[sections.length - 1].getAttribute('id');
    }

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Close mobile menu when link clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  // Back to top button
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   4. TECHNICAL SKILLS CATEGORY FILTERING
   ========================================================================== */
function initSkillFiltering() {
  const tabButtons = document.querySelectorAll('.skill-tab-btn');
  const categoryCards = document.querySelectorAll('.skill-category-card');

  if (!tabButtons.length || !categoryCards.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Toggle active tab
      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      categoryCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || filter === category) {
          card.style.display = 'block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   5. PROJECT DETAILS DEEP DIVE MODALS
   ========================================================================== */
const projectData = {
  civic: {
    title: 'Smart Civic Issue Reporting System',
    category: 'Full Stack Development',
    status: 'FEATURED',
    technologies: ['Python', 'Django', 'MySQL', 'Bootstrap', 'JavaScript', 'Chart.js'],
    githubUrl: 'https://github.com/nagamanoharyerubandi-tech/Smart-Civic-Issue-System',
    problem: 'Municipal corporations face major challenges handling decentralized citizen complaints. Citizens lack real-time visibility into complaint progress, while municipal desks suffer from high rates of duplicate complaints from multiple residents reporting the same pothole, water leak, or broken streetlight.',
    solution: 'Designed and engineered an automated full-stack civic resolution ecosystem. Citizens upload geotagged photos with GPS metadata. The backend runs smart proximity detection to flag duplicate tickets. Administrators monitor city-wide resolution metrics through interactive Chart.js analytics powered by normalized MySQL tables.',
    architecture: [
      'Modular Django Architecture with role-based access for Citizens and Municipal Ward Admins.',
      'Geotagged Photo Upload Pipeline parsing latitude & longitude from device uploads.',
      'Smart Duplicate Detection Algorithm matching proximity radius and issue categories to consolidate duplicate complaints.',
      'Real-time Progress Tracker giving citizens step-by-step resolution stages (Reported → Under Review → Assigned → Resolved).',
      'Interactive Chart.js Dashboard providing ward-by-ward analytics and resolution speed.'
    ],
    verifiedNote: 'All source code, models, and migrations are available in the GitHub repository.'
  },
  shopflow: {
    title: 'ShopFlow E-Commerce Website',
    category: 'Full Stack Development',
    status: 'COMPLETED',
    technologies: ['Python', 'Django', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Git'],
    githubUrl: 'https://github.com/nagamanoharyerubandi-tech/shopflow-ecommerce',
    problem: 'Modern e-commerce platforms require robust transaction management, distinct separation of user concerns, and scalable state handling between guest browsing, authenticated shopping carts, and administrative inventories.',
    solution: 'Developed a decoupled, highly maintainable Django e-commerce platform built strictly following modular architecture principles across dedicated apps. Implemented comprehensive shopping cart state persistence, order generation, and an administrative control suite for full inventory lifecycle management.',
    architecture: [
      'Dedicated accounts/ app managing customer authentication, profiles, and secure session state.',
      'Dedicated products/ app handling dynamic catalog browsing, categories, filtering, and stock counts.',
      'Dedicated cart/ app managing multi-item shopping carts with dynamic subtotal recalculation and session persistence.',
      'Dedicated orders/ app enforcing transactional integrity, order ID generation, and status tracking.',
      'Dedicated admin_dashboard/ app granting admins real-time metrics, product CRUD operations, and order lifecycle oversight.',
      'Relational MySQL schema with foreign key constraints, indexes, and Django ORM query optimization.'
    ],
    verifiedNote: 'Modular Django structure with clean separation of accounts, products, cart, orders, and admin_dashboard.'
  }
};

function initProjectModals() {
  const modalBackdrop = document.getElementById('project-modal-backdrop');
  const modalCloseBtn = document.getElementById('project-modal-close');
  const detailButtons = document.querySelectorAll('.btn-view-details');

  if (!modalBackdrop) return;

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    document.getElementById('modal-project-title').textContent = data.title;
    document.getElementById('modal-project-category').textContent = data.category;
    document.getElementById('modal-project-status').textContent = data.status;
    document.getElementById('modal-project-problem').textContent = data.problem;
    document.getElementById('modal-project-solution').textContent = data.solution;
    document.getElementById('modal-project-verified').textContent = data.verifiedNote;

    // Tech badges
    const techContainer = document.getElementById('modal-project-tech');
    techContainer.innerHTML = '';
    data.technologies.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'tech-pill';
      span.textContent = tech;
      techContainer.appendChild(span);
    });

    // Architecture list
    const archList = document.getElementById('modal-project-arch');
    archList.innerHTML = '';
    data.architecture.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'project-feature-item';
      li.innerHTML = `<span class="feature-check-icon">✓</span> <span>${item}</span>`;
      archList.appendChild(li);
    });

    // GitHub link
    const ghBtn = document.getElementById('modal-project-github');
    ghBtn.href = data.githubUrl;

    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  detailButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      openProjectModal(projId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeProjectModal();
    }
  });
}

/* ==========================================================================
   6. CONTACT FORM & RECRUITER ACTIONS
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const banner = document.getElementById('form-status-banner');
  const hireMeBtn = document.getElementById('btn-hire-me');
  const subjectInput = document.getElementById('form-subject');
  const messageInput = document.getElementById('form-message');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');

  // "Hire Me" quick template button
  if (hireMeBtn) {
    hireMeBtn.addEventListener('click', () => {
      subjectInput.value = 'Job Opportunity: Full Stack Developer Role at [Company]';
      messageInput.value = `Hello Naga Manohar,\n\nWe reviewed your portfolio and were impressed by your projects (especially the Smart Civic Issue System and ShopFlow).\n\nWe would love to discuss a Full Stack Developer opportunity with you. Let us know your availability for an introductory call.\n\nBest regards,\n[Your Name / Company]`;
      messageInput.focus();

      showToast('Recruitment template loaded into message box!');
    });
  }

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Client-side validation
    if (!name || !email || !subject || !message) {
      showBanner('Please fill in all fields before sending.', 'error');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showBanner('Please enter a valid email address.', 'error');
      return;
    }

    // Direct, honest email client dispatch
    // Requirement: "Never display a false submission success message."
    const recipient = 'nagamanoharyerubandi@gmail.com';
    const encodedSubject = encodeURIComponent(subject);
    const bodyContent = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const encodedBody = encodeURIComponent(bodyContent);

    const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;

    // Open user's configured default email client
    window.location.href = mailtoUrl;

    showBanner(
      `Opening your default email application to dispatch this message directly to ${recipient}. If your client did not launch, click "Copy Email" to message Manohar directly!`,
      'success'
    );

    // Save a backup draft in localStorage for user convenience
    try {
      localStorage.setItem('manohar_last_inquiry', JSON.stringify({ name, email, subject, timestamp: new Date().toISOString() }));
    } catch (err) {
      // safe fallback
    }
  });

  function showBanner(text, type) {
    if (!banner) return;
    banner.textContent = text;
    banner.className = `form-banner ${type}`;
    banner.style.display = 'flex';
  }
}

/* ==========================================================================
   7. RESUME PREVIEW & DOWNLOAD MODAL
   ========================================================================== */
function initResumeModal() {
  const resumeBackdrop = document.getElementById('resume-modal-backdrop');
  const resumeCloseBtn = document.getElementById('resume-modal-close');
  const openButtons = document.querySelectorAll('.btn-open-resume');
  const printBtn = document.getElementById('btn-print-resume');

  if (!resumeBackdrop) return;

  function openResume() {
    resumeBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    resumeBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openResume();
    });
  });

  if (resumeCloseBtn) {
    resumeCloseBtn.addEventListener('click', closeResume);
  }

  resumeBackdrop.addEventListener('click', (e) => {
    if (e.target === resumeBackdrop) {
      closeResume();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeBackdrop.classList.contains('open')) {
      closeResume();
    }
  });
}

/* ==========================================================================
   8. CLIPBOARD & TOAST NOTIFICATION UTILS
   ========================================================================== */
function initClipboardUtils() {
  const copyButtons = document.querySelectorAll('[data-copy]');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
      }).catch(() => {
        showToast(`Email: ${textToCopy}`);
      });
    });
  });
}

function showToast(message) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span>⚡</span> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

/* ==========================================================================
   9. SCROLL TRIGGERED REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}
