'use strict';

(() => {
  /* ========================================================================
     1. NAVBAR SCROLL STATE & MOBILE DRAWER
     ======================================================================== */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (header && menuToggle && mobileDrawer) {
    let isMenuOpen = false;

    const updateHeaderState = () => {
      const isScrolled = window.scrollY > 24;
      header.classList.toggle('is-solid', isScrolled || isMenuOpen);
    };

    const setMenuOpen = (open) => {
      isMenuOpen = open;
      mobileDrawer.hidden = !open;
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

      if (menuIconOpen && menuIconClose) {
        menuIconOpen.hidden = open;
        menuIconClose.hidden = !open;
      }

      updateHeaderState();
    };

    menuToggle.addEventListener('click', () => {
      setMenuOpen(!isMenuOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('scroll', updateHeaderState, { passive: true });
    updateHeaderState();
  }

  /* ========================================================================
     1B. DESKTOP GLOWING TAB NAVIGATION
     ======================================================================== */
  const desktopNav = document.querySelector('.desktop-nav');
  if (desktopNav) {
    const navItems = Array.from(desktopNav.querySelectorAll('.nav-list li'));
    const navLinks = Array.from(desktopNav.querySelectorAll('.nav-list li a'));
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeLi = navItems.find((item) => item.classList.contains('active')) || navItems[0] || null;
    let scrollSyncRaf = null;

    const inverseMousePosition = (element, event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      return {
        x1: -(x - rect.width / 2) / 20,
        y1: -(y - rect.height / 2) / 20,
      };
    };

    const positionIndicator = (targetLi) => {
      if (!targetLi) return;
      const navRect = desktopNav.getBoundingClientRect();
      if (navRect.width === 0) return;

      const liRect = targetLi.getBoundingClientRect();
      const offsetLeft = liRect.left - navRect.left;

      desktopNav.style.setProperty('--after-bg-position', offsetLeft);
      desktopNav.style.setProperty(
        '--after-radial-bg-position',
        liRect.left + liRect.width / 2 - navRect.left
      );
      desktopNav.style.setProperty('--after-bg-width', liRect.width);
    };

    const setActiveTab = (targetLi) => {
      if (!targetLi) return;
      navItems.forEach((item) => item.classList.remove('active'));
      targetLi.classList.add('active');
      activeLi = targetLi;
      positionIndicator(targetLi);
    };

    const findItemByHash = (hash) => {
      if (!hash) return null;
      const matchLink = navLinks.find((link) => link.getAttribute('href') === hash);
      return matchLink ? matchLink.closest('li') : null;
    };

    const syncActiveFromScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let currentMatch = navItems[0] || null;

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        const section = document.querySelector(href);
        if (section && section.offsetTop <= scrollMarker) {
          currentMatch = link.closest('li') || currentMatch;
        }
      });

      if (currentMatch && currentMatch !== activeLi) {
        setActiveTab(currentMatch);
      }
    };

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const targetLi = link.closest('li');
        if (targetLi) {
          setActiveTab(targetLi);
        }
      });

      link.addEventListener('mousemove', (event) => {
        if (reducedMotionQuery.matches) return;
        const tilt = inverseMousePosition(link, event);
        desktopNav.style.setProperty('--tilt-bg-y', tilt.x1 * 2);
        desktopNav.style.setProperty('--tilt-bg-x', tilt.y1 * 2);
      });

      link.addEventListener('mouseleave', () => {
        desktopNav.style.setProperty('--tilt-bg-y', 0);
        desktopNav.style.setProperty('--tilt-bg-x', 0);
      });
    });

    const initializeTabs = () => {
      const hashItem = findItemByHash(window.location.hash);
      if (hashItem) {
        setActiveTab(hashItem);
      } else {
        syncActiveFromScroll();
        if (activeLi) {
          positionIndicator(activeLi);
        }
      }
    };

    window.addEventListener('DOMContentLoaded', initializeTabs);
    window.addEventListener('hashchange', () => {
      const hashItem = findItemByHash(window.location.hash);
      if (hashItem) setActiveTab(hashItem);
    });
    window.addEventListener('resize', () => {
      if (activeLi) positionIndicator(activeLi);
    });
    window.addEventListener(
      'scroll',
      () => {
        if (scrollSyncRaf !== null) {
          window.cancelAnimationFrame(scrollSyncRaf);
        }
        scrollSyncRaf = window.requestAnimationFrame(syncActiveFromScroll);
      },
      { passive: true }
    );

    initializeTabs();
  }

  /* ========================================================================
     2. SERVICES INTERACTIVE PREVIEW
     ======================================================================== */
  const SERVICES = [
    {
      id: '01',
      title: 'Weight Training',
      src: '../assets/Photo%201.jpg',
      alt: 'Free-weight dumbbell rack and Olympic barbells at TORQUE FITNESS 3.0',
      width: 1280,
      height: 960,
      caption: 'Dedicated free-weight racks, dumbbells, and Olympic barbells.',
    },
    {
      id: '02',
      title: 'Cardio',
      src: '../assets/Photo%203.jpg',
      alt: 'Viva Fitness treadmills, elliptical, and spin bikes in the cardio zone',
      width: 1280,
      height: 960,
      caption: 'Commercial Viva Fitness treadmills, elliptical, and spin bikes.',
    },
    {
      id: '03',
      title: 'Personal Training',
      src: '../assets/Photo%209.jpg',
      alt: 'Viva Fitness strength station inside TORQUE FITNESS 3.0',
      width: 960,
      height: 1280,
      caption: 'One-on-one guidance from certified, experienced floor trainers.',
    },
    {
      id: '04',
      title: 'Strength & Conditioning',
      src: '../assets/Photo%202.webp',
      alt: 'Strength and functional training floor at TORQUE FITNESS 3.0',
      width: 1360,
      height: 1020,
      caption: 'Full-floor strength stations and cable resistance equipment.',
    },
    {
      id: '05',
      title: 'Group Fitness',
      src: '../assets/Photo%205.jpg',
      alt: 'Indoor cycling bikes and group conditioning area at TORQUE FITNESS 3.0',
      width: 1280,
      height: 960,
      caption: 'Structured trainer-led sessions in an air-conditioned floor.',
    },
  ];

  const serviceButtons = document.querySelectorAll('[data-service-index]');
  const servicePreviewImage = document.getElementById('service-preview-image');
  const servicePreviewEyebrow = document.getElementById('service-preview-eyebrow');
  const servicePreviewTitle = document.getElementById('service-preview-title');
  const servicePreviewCaption = document.getElementById('service-preview-caption');

  if (
    serviceButtons.length > 0 &&
    servicePreviewImage &&
    servicePreviewEyebrow &&
    servicePreviewTitle &&
    servicePreviewCaption
  ) {
    const setActiveService = (index) => {
      const item = SERVICES[index];
      if (!item) return;

      serviceButtons.forEach((btn, btnIndex) => {
        const active = btnIndex === index;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      servicePreviewImage.src = item.src;
      servicePreviewImage.alt = item.alt;
      servicePreviewImage.width = item.width;
      servicePreviewImage.height = item.height;
      servicePreviewEyebrow.textContent = `${item.id} / ${item.title}`;
      servicePreviewTitle.textContent = item.title;
      servicePreviewCaption.textContent = item.caption;
    };

    serviceButtons.forEach((btn) => {
      const index = Number(btn.getAttribute('data-service-index'));
      btn.addEventListener('click', () => setActiveService(index));
      btn.addEventListener('mouseenter', () => setActiveService(index));
    });
  }

  /* ========================================================================
     3. GALLERY SLIDER, KEYBOARD & AUTOPLAY
     ======================================================================== */
  const GALLERY_META = [
    { label: 'Free Weights & Dumbbell Rack', zone: 'Strength Zone' },
    { label: 'Main Air-Conditioned Training Floor', zone: 'Training Floor' },
    { label: 'Viva Fitness Cardio Line', zone: 'Cardio Zone' },
    { label: 'Viva Fitness Q5 Treadmills', zone: 'Cardio Zone' },
    { label: 'Indoor Spin & Conditioning Bikes', zone: 'Cardio Zone' },
    { label: 'Viva Fitness Assisted Dip & Chin Station', zone: 'Strength Zone' },
    { label: 'Preacher Curl & Arm Station', zone: 'Strength Zone' },
    { label: 'Upper-Body Strength Machines', zone: 'Strength Zone' },
    { label: 'Plate-Loaded Leg Press Station', zone: 'Lower Body' },
    { label: 'Dedicated Strength & Cable Area', zone: 'Strength Zone' },
    { label: 'Viva Fitness Leg Extension Station', zone: 'Lower Body' },
  ];

  const gallerySection = document.getElementById('facilities');
  const galleryTrack = document.getElementById('gallery-track');
  const galleryStage = document.getElementById('gallery-stage');
  const galleryArrowGroup = document.getElementById('gallery-arrow-group');
  const prevButton = document.getElementById('gallery-prev');
  const nextButton = document.getElementById('gallery-next');
  const counterCurrent = document.getElementById('gallery-counter-current');
  const slideLabel = document.getElementById('gallery-slide-label');
  const slideTag = document.getElementById('gallery-slide-tag');
  const paginationContainer = document.getElementById('gallery-pagination');

  if (
    gallerySection &&
    galleryTrack &&
    galleryStage &&
    prevButton &&
    nextButton &&
    counterCurrent &&
    slideLabel &&
    slideTag &&
    paginationContainer
  ) {
    const slides = Array.from(galleryTrack.querySelectorAll('.gallery-slide'));
    const totalSlides = slides.length;
    const AUTOPLAY_INTERVAL_MS = 5000;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let activeIndex = 0;
    let isPointerOver = false;
    let isFocusWithin = false;
    let autoplayTimer = null;

    // Build pagination indicators
    const dots = GALLERY_META.map((meta, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', String(index === 0));
      dot.setAttribute('aria-label', `View slide ${index + 1} of ${totalSlides}: ${meta.label}`);
      dot.className = index === 0 ? 'gallery-dot is-active' : 'gallery-dot';
      dot.addEventListener('click', () => goToSlide(index));
      paginationContainer.appendChild(dot);
      return dot;
    });

    const stopAutoplay = () => {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (isPointerOver || isFocusWithin || reducedMotionQuery.matches) return;
      autoplayTimer = window.setInterval(() => {
        goToSlide((activeIndex + 1) % totalSlides);
      }, AUTOPLAY_INTERVAL_MS);
    };

    const renderSlide = () => {
      galleryTrack.style.transform = `translate3d(-${activeIndex * 100}%, 0, 0)`;
      counterCurrent.textContent = String(activeIndex + 1).padStart(2, '0');

      const meta = GALLERY_META[activeIndex];
      if (meta) {
        slideLabel.textContent = meta.label;
        slideTag.textContent = meta.zone;
      }

      slides.forEach((slide, index) => {
        slide.setAttribute('aria-hidden', String(index !== activeIndex));
        const img = slide.querySelector('img');
        if (img) {
          const isNearby =
            index === activeIndex ||
            index === (activeIndex + 1) % totalSlides ||
            index === (activeIndex - 1 + totalSlides) % totalSlides;
          if (isNearby) {
            img.loading = 'eager';
          }
        }
      });

      dots.forEach((dot, index) => {
        const isActive = index === activeIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });
    };

    const goToSlide = (nextIndex) => {
      activeIndex = (nextIndex + totalSlides) % totalSlides;
      renderSlide();
      startAutoplay();
    };

    prevButton.addEventListener('click', () => goToSlide(activeIndex - 1));
    nextButton.addEventListener('click', () => goToSlide(activeIndex + 1));

    gallerySection.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(activeIndex + 1);
      }
    });

    const bindHoverPause = (element) => {
      if (!element) return;
      element.addEventListener('mouseenter', () => {
        isPointerOver = true;
        stopAutoplay();
      });
      element.addEventListener('mouseleave', () => {
        isPointerOver = false;
        startAutoplay();
      });
    };

    bindHoverPause(galleryStage);
    bindHoverPause(galleryArrowGroup);

    gallerySection.addEventListener('focusin', () => {
      isFocusWithin = true;
      stopAutoplay();
    });

    gallerySection.addEventListener('focusout', (event) => {
      if (!gallerySection.contains(event.relatedTarget)) {
        isFocusWithin = false;
        startAutoplay();
      }
    });

    reducedMotionQuery.addEventListener('change', () => {
      startAutoplay();
    });

    renderSlide();
    startAutoplay();
  }

  /* ========================================================================
     4. CLIENT TESTIMONIALS HORIZONTAL SCROLL & CONTROLS
     ======================================================================== */
  const testimonialsCarousel = document.getElementById('testimonials-carousel');
  const testimonialsTrack = document.getElementById('testimonials-track');
  const testimonialsPrev = document.getElementById('testimonials-prev');
  const testimonialsNext = document.getElementById('testimonials-next');
  const testimonialsDots = document.getElementById('testimonials-dots');

  if (
    testimonialsCarousel &&
    testimonialsTrack &&
    testimonialsPrev &&
    testimonialsNext &&
    testimonialsDots
  ) {
    const testimonialCards = Array.from(testimonialsTrack.querySelectorAll('.testimonial-card'));
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeIndex = 0;
    let lastMaxIndex = -1;
    let scrollRaf = null;

    const getVisibleCount = () => {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    };

    const getMaxIndex = () => Math.max(0, testimonialCards.length - getVisibleCount());

    const updateButtons = (maxIndex) => {
      testimonialsPrev.disabled = activeIndex <= 0;
      testimonialsNext.disabled = activeIndex >= maxIndex;
    };

    const updateDots = () => {
      const dots = testimonialsDots.querySelectorAll('.testimonials-dot');
      dots.forEach((dot, idx) => {
        const active = idx === activeIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    const buildDots = () => {
      const maxIndex = getMaxIndex();
      if (maxIndex === lastMaxIndex) {
        updateDots();
        updateButtons(maxIndex);
        return;
      }

      lastMaxIndex = maxIndex;
      testimonialsDots.innerHTML = '';

      for (let i = 0; i <= maxIndex; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = i === activeIndex ? 'testimonials-dot is-active' : 'testimonials-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', String(i === activeIndex));
        dot.setAttribute('aria-label', `Show testimonials starting at ${i + 1}`);
        dot.addEventListener('click', () => scrollToCard(i));
        testimonialsDots.appendChild(dot);
      }

      updateButtons(maxIndex);
    };

    const scrollToCard = (targetIndex) => {
      const maxIndex = getMaxIndex();
      activeIndex = Math.max(0, Math.min(targetIndex, maxIndex));
      const targetCard = testimonialCards[activeIndex];
      if (!targetCard) return;

      testimonialsTrack.scrollTo({
        left: targetCard.offsetLeft,
        behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
      });

      updateDots();
      updateButtons(maxIndex);
    };

    const syncFromScroll = () => {
      const maxIndex = getMaxIndex();
      const currentScroll = testimonialsTrack.scrollLeft;
      let nearest = 0;
      let smallestDiff = Infinity;

      for (let i = 0; i <= maxIndex; i += 1) {
        const diff = Math.abs(testimonialCards[i].offsetLeft - currentScroll);
        if (diff < smallestDiff) {
          smallestDiff = diff;
          nearest = i;
        }
      }

      if (nearest !== activeIndex) {
        activeIndex = nearest;
        updateDots();
        updateButtons(maxIndex);
      }
    };

    testimonialsPrev.addEventListener('click', () => scrollToCard(activeIndex - 1));
    testimonialsNext.addEventListener('click', () => scrollToCard(activeIndex + 1));

    testimonialsTrack.addEventListener(
      'scroll',
      () => {
        if (scrollRaf !== null) {
          window.cancelAnimationFrame(scrollRaf);
        }
        scrollRaf = window.requestAnimationFrame(syncFromScroll);
      },
      { passive: true }
    );

    testimonialsCarousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollToCard(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollToCard(activeIndex + 1);
      }
    });

    window.addEventListener('resize', () => {
      const maxIndex = getMaxIndex();
      if (activeIndex > maxIndex) {
        activeIndex = maxIndex;
      }
      buildDots();
    });

    buildDots();
  }
})();
