/* ================================================
   JITENDRA GLAZING — Main JS
   Auto-sliding hero carousel, scroll animations,
   navbar effects, mobile menu
   ================================================ */

import './style.css';

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     1. Hero carousel — auto-sliding with Ken Burns
     --------------------------------------------------- */
  const slides = document.querySelectorAll('.hero__slide');
  const indicators = document.querySelectorAll('.hero__indicator');
  let currentSlide = 0;
  let carouselInterval = null;
  const SLIDE_INTERVAL = 5000; // 5 seconds

  function goToSlide(index) {
    // Remove active from current
    slides[currentSlide].classList.remove('hero__slide--active');
    indicators[currentSlide].classList.remove('hero__indicator--active');

    // Reset the Ken Burns animation on previous slide
    slides[currentSlide].style.animation = 'none';
    // Force reflow
    void slides[currentSlide].offsetHeight;

    // Set new
    currentSlide = index;
    slides[currentSlide].classList.add('hero__slide--active');
    indicators[currentSlide].classList.add('hero__indicator--active');

    // Restart Ken Burns
    slides[currentSlide].style.animation = 'kenBurns 6s ease-in-out forwards';
  }

  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  }

  function startCarousel() {
    carouselInterval = setInterval(nextSlide, SLIDE_INTERVAL);
  }

  function resetCarousel() {
    clearInterval(carouselInterval);
    startCarousel();
  }

  // Indicator click events
  indicators.forEach((indicator) => {
    indicator.addEventListener('click', () => {
      const slideIndex = parseInt(indicator.dataset.slide, 10);
      if (slideIndex !== currentSlide) {
        goToSlide(slideIndex);
        resetCarousel();
      }
    });
  });

  // Start auto-play
  startCarousel();

  // Pause on hover for accessibility
  const heroEl = document.getElementById('hero');
  if (heroEl) {
    heroEl.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    heroEl.addEventListener('mouseleave', startCarousel);
  }

  /* ---------------------------------------------------
     2. Initial hero fade-in
     --------------------------------------------------- */
  requestAnimationFrame(() => {
    const heroContent = document.getElementById('hero-content');
    if (heroContent) heroContent.classList.add('visible');
  });

  /* ---------------------------------------------------
     3. Intersection Observer — scroll reveal
     --------------------------------------------------- */
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // stop observing once revealed for perf
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(element => {
    if (element.id !== 'hero-content') {
      observer.observe(element);
    }
  });

  /* ---------------------------------------------------
     4. Navbar scroll effect
     --------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
    lastScroll = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  /* ---------------------------------------------------
     5. Active nav link tracking
     --------------------------------------------------- */
  const sections = document.querySelectorAll('header[id], section[id], footer[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('navbar__link--active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('navbar__link--active');
          }
        });
      }
    });
  }, { root: null, rootMargin: '-30% 0px -70% 0px', threshold: 0 });

  sections.forEach(section => sectionObserver.observe(section));

  /* ---------------------------------------------------
     6. Mobile Menu Toggle
     --------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileIcon = mobileToggle?.querySelector('.material-symbols-outlined');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('navbar__mobile-menu--open');
      if (mobileIcon) {
        mobileIcon.textContent = isOpen ? 'close' : 'menu';
      }
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('.navbar__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('navbar__mobile-menu--open');
        if (mobileIcon) mobileIcon.textContent = 'menu';
      });
    });
  }

  /* ---------------------------------------------------
     7. Smooth scroll for CTA buttons
     --------------------------------------------------- */
  const heroCta = document.getElementById('hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', () => {
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const navCta = document.getElementById('nav-cta');
  if (navCta) {
    navCta.addEventListener('click', () => {
      document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
});
