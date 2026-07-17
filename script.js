/**
 * REAL ESTATE — LUXURY ADVISORY BRAND SCRIPT
 * Vanilla JavaScript for sophisticated interactions, scroll reveals,
 * FAQ toggles, sticky navigation, mobile drawer, and luxury confirmation modals.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initScrollReveal();
  initAccordionFAQ();
  initMobileNavigation();
  initActiveNavTracking();
  initTestimonialSlider();
  initFormAndModalInteractions();
  initCardHoverPolish();
});

/**
 * 1. Sticky / Semi-Sticky Header Behavior
 */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check initial state
}

/**
 * 2. IntersectionObserver for Scroll Reveal & Staggered Animations
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const delay = target.getAttribute('data-delay') || 0;
        
        setTimeout(() => {
          target.classList.add('is-revealed');
        }, delay);

        obs.unobserve(target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/**
 * 3. Accordion FAQ Interactions
 */
function initAccordionFAQ() {
  const faqAccordion = document.getElementById('faqAccordion');
  if (!faqAccordion) return;

  const faqItems = faqAccordion.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerPanel = item.querySelector('.faq-answer');

    if (!questionBtn || !answerPanel) return;

    questionBtn.addEventListener('click', () => {
      const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';

      // Optional: Close all other open items for clean accordion behavior
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherPanel = otherItem.querySelector('.faq-answer');
          if (otherBtn && otherPanel) {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherPanel.style.maxHeight = null;
          }
        }
      });

      // Toggle current item
      if (isExpanded) {
        questionBtn.setAttribute('aria-expanded', 'false');
        answerPanel.style.maxHeight = null;
      } else {
        questionBtn.setAttribute('aria-expanded', 'true');
        answerPanel.style.maxHeight = answerPanel.scrollHeight + 'px';
      }
    });
  });
}

/**
 * 4. Mobile Navigation Drawer Behavior
 */
function initMobileNavigation() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const drawer = document.getElementById('mobileNavDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !drawer || !closeBtn) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Close when clicking outside drawer content
  window.addEventListener('click', (e) => {
    if (drawer.classList.contains('open') && e.target === drawer) {
      closeDrawer();
    }
  });

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/**
 * 5. Active State Handling for Navigation Links
 */
function initActiveNavTracking() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  if (!sections.length || !navLinks.length) return;

  const handleScroll = () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * 6. Testimonials Slider Polish & Transitions
 */
function initTestimonialSlider() {
  const dots = document.querySelectorAll('.slider-dots .dot');
  const cards = document.querySelectorAll('.testimonial-card');

  if (!dots.length || !cards.length) return;

  let activeIndex = 0;
  let intervalId = null;

  const updateActiveIndex = (index) => {
    activeIndex = index;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === activeIndex);
    });

    cards.forEach((card, i) => {
      if (i === activeIndex) {
        card.style.transform = 'scale(1.02) translateY(-6px)';
        card.style.borderColor = 'rgba(212, 175, 55, 0.6)';
        card.style.boxShadow = '0 12px 36px rgba(212, 175, 55, 0.22)';
      } else {
        card.style.transform = '';
        card.style.borderColor = '';
        card.style.boxShadow = '';
      }
    });
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      updateActiveIndex(index);
      if (intervalId) clearInterval(intervalId);
    });
  });

  // Auto rotate every 6 seconds
  intervalId = setInterval(() => {
    activeIndex = (activeIndex + 1) % cards.length;
    updateActiveIndex(activeIndex);
  }, 6000);

  // Initialize initial highlight
  updateActiveIndex(0);
}

/**
 * 7. Form Submission & Custom Luxury Confirmation Modal
 */
function initFormAndModalInteractions() {
  const form = document.getElementById('consultationForm');
  const modal = document.getElementById('confirmationModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const dismissBtn = document.getElementById('modalDismissBtn');
  const backdrop = document.getElementById('modalBackdrop');
  const summaryBox = document.getElementById('modalSummaryBox');
  const planButtons = document.querySelectorAll('[data-plan]');

  if (!modal) return;

  const showModal = (title, summaryText) => {
    const modalTitleEl = document.getElementById('modalTitle');
    if (modalTitleEl && title) modalTitleEl.textContent = title;
    if (summaryBox && summaryText) summaryBox.innerHTML = summaryText;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (dismissBtn) dismissBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Handle Plan / Tier Button Clicks
  planButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const planName = btn.getAttribute('data-plan') || 'Private Advisory Tier';
      
      showModal(
        'Advisory Invitation Initiated',
        `<strong>Requested Tier:</strong> ${planName}<br><strong>Status:</strong> Priority Private Dossier Assigned`
      );
    });
  });

  // Handle Contact Form Submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullNameInput = document.getElementById('fullName');
      const emailInput = document.getElementById('emailAddress');
      const serviceSelect = document.getElementById('serviceInterest');
      const budgetSelect = document.getElementById('budgetRange');

      const fullName = fullNameInput ? fullNameInput.value.trim() : 'Esteemed Client';
      const email = emailInput ? emailInput.value.trim() : 'confidential@client.com';
      const service = serviceSelect ? serviceSelect.value : 'Luxury Advisory';
      const budget = budgetSelect ? budgetSelect.value : 'Bespoke';

      if (!fullName || !email) {
        alert('Please provide your name and private email address to proceed.');
        return;
      }

      showModal(
        'Consultation Request Received',
        `<strong>Client:</strong> ${fullName}<br><strong>Mandate Interest:</strong> ${service}<br><strong>Budget Parameters:</strong> ${budget}`
      );

      form.reset();
    });
  }
}

/**
 * 8. Card Hover Polish & Mouse interactive glow
 */
function initCardHoverPolish() {
  const interactiveCards = document.querySelectorAll('.service-card, .plan-card, .team-card');

  interactiveCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}
