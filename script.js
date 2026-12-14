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
    const navReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isMenuOpen = false;
    let lastSolidState = null;
    let headerRaf = null;
    let drawerCloseTimer = null;

    const updateHeaderState = () => {
      headerRaf = null;
      const isScrolled = window.scrollY > 24;
      const shouldBeSolid = isScrolled || isMenuOpen;
      if (shouldBeSolid !== lastSolidState) {
        lastSolidState = shouldBeSolid;
        header.classList.toggle('is-solid', shouldBeSolid);
      }
    };

    const setMenuOpen = (open) => {
      isMenuOpen = open;
      if (drawerCloseTimer !== null) {
        window.clearTimeout(drawerCloseTimer);
        drawerCloseTimer = null;
      }

      if (open) {
        mobileDrawer.hidden = false;
        void mobileDrawer.offsetHeight;
        mobileDrawer.classList.add('is-open');
      } else {
        mobileDrawer.classList.remove('is-open');
        if (navReducedMotion.matches) {
          mobileDrawer.hidden = true;
        } else {
          drawerCloseTimer = window.setTimeout(() => {
            drawerCloseTimer = null;
            if (!isMenuOpen) {
              mobileDrawer.hidden = true;
            }
          }, 270);
        }
      }

      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

      if (menuIconOpen && menuIconClose) {
        menuIconOpen.toggleAttribute('hidden', open);
        menuIconClose.toggleAttribute('hidden', !open);
      }

      updateHeaderState();
    };

    mobileDrawer.addEventListener('transitionend', (event) => {
      if (
        event.target === mobileDrawer &&
        event.propertyName === 'transform' &&
        !isMenuOpen
      ) {
        if (drawerCloseTimer !== null) {
          window.clearTimeout(drawerCloseTimer);
          drawerCloseTimer = null;
        }
        mobileDrawer.hidden = true;
      }
    });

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

    window.addEventListener(
      'scroll',
      () => {
        if (headerRaf !== null) return;
        headerRaf = window.requestAnimationFrame(updateHeaderState);
      },
      { passive: true }
    );
    updateHeaderState();
  }

  /* ========================================================================
     1B. DESKTOP GLOWING TAB NAVIGATION & HASH ROUTING
     ======================================================================== */
  const desktopNav = document.querySelector('.desktop-nav');
  const routeSections = Array.from(document.querySelectorAll('[data-route]'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-link'));
  const ROUTE_TITLES = {
    home: 'Torque Fitness 3.0 | Premium Gym in Jadavpur, Kolkata',
    about: 'About Us | Torque Fitness 3.0 — Jadavpur, Kolkata',
    services: 'Services | Torque Fitness 3.0 — Jadavpur, Kolkata',
    facilities: 'Facilities & Equipment | Torque Fitness 3.0 — Jadavpur, Kolkata',
    membership: 'Membership & ₹99 Fitness Passport | Torque Fitness 3.0',
    contact: 'Contact & Location | Torque Fitness 3.0 — Jadavpur, Kolkata',
  };
  const HASH_TO_ROUTE = {
    '': 'home',
    '#': 'home',
    '#home': 'home',
    '#testimonials': 'home',
    '#about': 'about',
    '#services': 'services',
    '#facilities': 'facilities',
    '#why-choose': 'facilities',
    '#membership': 'membership',
    '#fitness-passport': 'membership',
    '#contact': 'contact',
  };
  let currentRoute = 'home';

  if (desktopNav) {
    const navItems = Array.from(desktopNav.querySelectorAll('.nav-list li'));
    const navLinks = Array.from(desktopNav.querySelectorAll('.nav-list li a'));
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeLi = navItems.find((item) => item.classList.contains('active')) || navItems[0] || null;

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
      navLinks.forEach((link) => link.removeAttribute('aria-current'));
      targetLi.classList.add('active');
      const activeLink = targetLi.querySelector('a');
      if (activeLink) activeLink.setAttribute('aria-current', 'page');
      activeLi = targetLi;
      positionIndicator(targetLi);
    };

    const applyRoute = (rawHash, shouldScroll = true) => {
      if (rawHash === '#top' || rawHash === '#main-content') {
        return;
      }

      const route = HASH_TO_ROUTE[rawHash] || 'home';
      const routeChanged = route !== currentRoute;
      currentRoute = route;

      routeSections.forEach((section) => {
        section.hidden = section.dataset.route !== route;
      });

      if (document.body) {
        document.body.classList.toggle('subpage', route !== 'home');
      }
      if (ROUTE_TITLES[route]) {
        document.title = ROUTE_TITLES[route];
      }

      const targetHref = `#${route}`;
      const matchLink = navLinks.find((link) => link.getAttribute('href') === targetHref);
      if (matchLink) {
        setActiveTab(matchLink.closest('li'));
      }

      mobileLinks.forEach((link) => {
        if (link.getAttribute('href') === targetHref) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      if (shouldScroll) {
        if (rawHash === '#testimonials' || rawHash === '#why-choose') {
          const targetEl = document.querySelector(rawHash);
          if (targetEl && typeof targetEl.scrollIntoView === 'function') {
            targetEl.scrollIntoView({ behavior: 'auto' });
          }
        } else if (routeChanged) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }

      window.dispatchEvent(new CustomEvent('torque:routechange', { detail: { route } }));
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
      applyRoute(window.location.hash || '#home', false);
    };

    window.addEventListener('DOMContentLoaded', initializeTabs);
    window.addEventListener('hashchange', () => {
      applyRoute(window.location.hash || '#home', true);
    });
    window.addEventListener('load', () => {
      if (activeLi) positionIndicator(activeLi);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (activeLi) positionIndicator(activeLi);
      });
    }
    window.addEventListener('resize', () => {
      if (activeLi) positionIndicator(activeLi);
    });

    initializeTabs();
  }

  /* ========================================================================
     2. SERVICES INTERACTIVE PREVIEW
     ======================================================================== */
  const SERVICES = [
    {
      id: '01',
      title: 'Weight Training',
      src: 'assets/Photo%201.webp',
      srcset: 'assets/Photo%201-mobile.webp 640w, assets/Photo%201.webp 1280w',
      alt: 'Free-weight dumbbell rack and Olympic barbells at TORQUE FITNESS 3.0',
      width: 1280,
      height: 960,
      caption: 'Dedicated free-weight racks, dumbbells, and Olympic barbells.',
    },
    {
      id: '02',
      title: 'Cardio',
      src: 'assets/Photo%203.webp',
      srcset: 'assets/Photo%203-mobile.webp 640w, assets/Photo%203.webp 1280w',
      alt: 'Viva Fitness treadmills, elliptical, and spin bikes in the cardio zone',
      width: 1280,
      height: 960,
      caption: 'Commercial Viva Fitness treadmills, elliptical, and spin bikes.',
    },
    {
      id: '03',
      title: 'Personal Training',
      src: 'assets/Photo%206.webp',
      srcset: 'assets/Photo%206-mobile.webp 480w, assets/Photo%206.webp 960w',
      alt: 'Viva Fitness strength station inside TORQUE FITNESS 3.0',
      width: 960,
      height: 1280,
      caption: 'One-on-one guidance from certified, experienced floor trainers.',
    },
    {
      id: '04',
      title: 'Strength & Conditioning',
      src: 'assets/Photo%202.webp',
      srcset: 'assets/Photo%202-mobile.webp 680w, assets/Photo%202.webp 1360w',
      alt: 'Strength and functional training floor at TORQUE FITNESS 3.0',
      width: 1360,
      height: 1020,
      caption: 'Full-floor strength stations and cable resistance equipment.',
    },
    {
      id: '05',
      title: 'Group Fitness',
      src: 'assets/Photo%205.webp',
      srcset: 'assets/Photo%205-mobile.webp 640w, assets/Photo%205.webp 1280w',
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
      if (item.srcset) {
        servicePreviewImage.srcset = item.srcset;
      } else {
        servicePreviewImage.removeAttribute('srcset');
      }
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
     3. GALLERY FIVE-IMAGE LAYERED CAROUSEL & SLIDESHOW CONTROLS
     ======================================================================== */
  const gallerySection = document.getElementById('facilities');
  const galleryStage = document.getElementById('gallery-stage');
  const galleryTrack = document.getElementById('gallery-track');
  const playToggleBtn = document.getElementById('gallery-play-toggle');
  const iconPause = document.getElementById('gallery-icon-pause');
  const iconPlay = document.getElementById('gallery-icon-play');
  const paginationContainer = document.getElementById('gallery-pagination');

  if (
    gallerySection &&
    galleryStage &&
    galleryTrack &&
    playToggleBtn &&
    iconPause &&
    iconPlay &&
    paginationContainer
  ) {
    const slides = Array.from(galleryTrack.querySelectorAll('.gallery-slide'));
    const totalSlides = slides.length;
    const AUTOPLAY_INTERVAL_MS = 4000;
    const MIN_SWIPE_DISTANCE = 50;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let currentIndex = 0;
    let isPlaying = !reducedMotionQuery.matches;
    let autoplayTimer = null;
    let suppressNextClick = false;

    const stopAutoplay = () => {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (!isPlaying || totalSlides <= 1 || reducedMotionQuery.matches) return;
      autoplayTimer = window.setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        renderGallery();
      }, AUTOPLAY_INTERVAL_MS);
    };

    const updatePlayButton = () => {
      iconPause.toggleAttribute('hidden', !isPlaying);
      iconPlay.toggleAttribute('hidden', isPlaying);
      playToggleBtn.setAttribute('aria-label', isPlaying ? 'Pause slideshow' : 'Play slideshow');
      playToggleBtn.setAttribute('aria-pressed', String(isPlaying));
    };

    const renderIndicators = () => {
      paginationContainer.innerHTML = '';
      if (totalSlides === 0) return;

      let start = 0;
      let count = totalSlides;
      if (totalSlides > 6) {
        count = 6;
        if (currentIndex < 3) {
          start = 0;
        } else if (currentIndex >= totalSlides - 3) {
          start = totalSlides - 6;
        } else {
          start = currentIndex - 2;
        }
      }

      for (let i = 0; i < count; i += 1) {
        const idx = start + i;
        const isActive = idx === currentIndex;

        if (isActive) {
          const trackBtn = document.createElement('button');
          trackBtn.type = 'button';
          trackBtn.className = 'gallery-indicator-track';
          trackBtn.setAttribute('role', 'tab');
          trackBtn.setAttribute('aria-selected', 'true');
          trackBtn.setAttribute('aria-label', `Slide ${idx + 1} of ${totalSlides} (active)`);

          const fill = document.createElement('span');
          fill.className = `gallery-indicator-fill ${isPlaying ? 'is-animating' : 'is-paused'}`;
          trackBtn.appendChild(fill);

          trackBtn.addEventListener('click', () => goToSlide(idx));
          paginationContainer.appendChild(trackBtn);
        } else {
          const dotBtn = document.createElement('button');
          dotBtn.type = 'button';
          dotBtn.className = 'gallery-indicator-dot';
          dotBtn.setAttribute('role', 'tab');
          dotBtn.setAttribute('aria-selected', 'false');
          dotBtn.setAttribute('aria-label', `Go to slide ${idx + 1}`);
          dotBtn.addEventListener('click', () => goToSlide(idx));
          paginationContainer.appendChild(dotBtn);
        }
      }
    };

    const renderGallery = () => {
      slides.forEach((slide) => {
        slide.dataset.pos = 'hidden';
        slide.setAttribute('aria-hidden', 'true');
      });

      const offsets = [-2, -1, 0, 1, 2];
      offsets.forEach((offset) => {
        const idx = (currentIndex + offset + totalSlides) % totalSlides;
        const slide = slides[idx];
        if (slide) {
          slide.dataset.pos = String(offset);
          slide.setAttribute('aria-hidden', String(offset !== 0));
          const img = slide.querySelector('img');
          if (img && Math.abs(offset) <= 1) {
            img.loading = 'eager';
          }
        }
      });

      renderIndicators();
    };

    const goToSlide = (nextIndex) => {
      currentIndex = (nextIndex + totalSlides) % totalSlides;
      renderGallery();
      startAutoplay();
    };

    const nextPhoto = () => goToSlide(currentIndex + 1);
    const prevPhoto = () => goToSlide(currentIndex - 1);

    slides.forEach((slide) => {
      slide.addEventListener('click', () => {
        if (suppressNextClick) {
          suppressNextClick = false;
          return;
        }
        const pos = slide.dataset.pos;
        if (pos === '-1') {
          prevPhoto();
        } else if (pos === '1') {
          nextPhoto();
        } else if (pos === '-2') {
          prevPhoto();
          window.setTimeout(prevPhoto, 150);
        } else if (pos === '2') {
          nextPhoto();
          window.setTimeout(nextPhoto, 150);
        }
      });
    });

    playToggleBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      updatePlayButton();
      renderGallery();
      if (isPlaying) {
        startAutoplay();
      } else {
        stopAutoplay();
      }
    });

    let isSwiping = false;
    let swipeStartX = null;
    let swipeEndX = null;

    const finishSwipe = (fromMouse) => {
      if (!isSwiping || swipeStartX === null || swipeEndX === null) {
        isSwiping = false;
        galleryStage.classList.remove('is-swiping');
        swipeStartX = null;
        swipeEndX = null;
        return;
      }

      const distance = swipeStartX - swipeEndX;
      if (fromMouse && Math.abs(distance) > 8) {
        suppressNextClick = true;
      }

      if (distance > MIN_SWIPE_DISTANCE) {
        nextPhoto();
      } else if (distance < -MIN_SWIPE_DISTANCE) {
        prevPhoto();
      }

      isSwiping = false;
      galleryStage.classList.remove('is-swiping');
      swipeStartX = null;
      swipeEndX = null;
    };

    galleryStage.addEventListener(
      'touchstart',
      (event) => {
        isSwiping = true;
        swipeEndX = null;
        swipeStartX = event.targetTouches[0].clientX;
      },
      { passive: true }
    );

    galleryStage.addEventListener(
      'touchmove',
      (event) => {
        if (!isSwiping || swipeStartX === null) return;
        swipeEndX = event.targetTouches[0].clientX;
      },
      { passive: true }
    );

    galleryStage.addEventListener('touchend', () => finishSwipe(false));
    galleryStage.addEventListener('touchcancel', () => finishSwipe(false));

    galleryStage.addEventListener('mousedown', (event) => {
      isSwiping = true;
      galleryStage.classList.add('is-swiping');
      swipeEndX = null;
      swipeStartX = event.clientX;
    });

    galleryStage.addEventListener('mousemove', (event) => {
      if (!isSwiping || swipeStartX === null) return;
      swipeEndX = event.clientX;
    });

    galleryStage.addEventListener('mouseup', () => finishSwipe(true));
    galleryStage.addEventListener('mouseleave', () => finishSwipe(true));

    gallerySection.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevPhoto();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextPhoto();
      }
    });

    reducedMotionQuery.addEventListener('change', () => {
      if (reducedMotionQuery.matches) {
        isPlaying = false;
        stopAutoplay();
        updatePlayButton();
        renderGallery();
      }
    });

    updatePlayButton();
    renderGallery();
    if (currentRoute === 'facilities') {
      startAutoplay();
    }

    window.addEventListener('torque:routechange', (event) => {
      if (event.detail && event.detail.route === 'facilities') {
        renderGallery();
        startAutoplay();
      } else {
        stopAutoplay();
      }
    });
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
      scrollRaf = null;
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
        if (scrollRaf !== null) return;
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

  /* ========================================================================
     5. CONTACT FORM VALIDATION & MAILTO HANDOFF
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const contactSubmitBtn = document.getElementById('contact-submit');
  const contactStatus = document.getElementById('contact-form-status');

  if (contactForm && contactSubmitBtn && contactStatus) {
    let isSubmitting = false;

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      [nameInput, emailInput, messageInput].forEach((field) => {
        if (field && typeof field.value === 'string') {
          field.value = field.value.trim();
        }
      });

      if (!contactForm.checkValidity()) {
        contactStatus.hidden = false;
        contactStatus.classList.add('is-error');
        contactStatus.textContent = 'Please complete all required fields with a valid email address.';
        contactForm.reportValidity();
        return;
      }

      isSubmitting = true;
      contactSubmitBtn.disabled = true;

      const name = nameInput.value;
      const email = emailInput.value;
      const message = messageInput.value;

      const mailtoSubject = `Gym Enquiry from ${name}`;
      const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl =
        `mailto:Sanjibdatta2nov@gmail.com?subject=${encodeURIComponent(mailtoSubject)}` +
        `&body=${encodeURIComponent(mailtoBody)}`;

      contactStatus.hidden = false;
      contactStatus.classList.remove('is-error');
      contactStatus.textContent =
        'Opening your email app to send this enquiry to Sanjibdatta2nov@gmail.com.';

      window.location.href = mailtoUrl;

      window.setTimeout(() => {
        isSubmitting = false;
        contactSubmitBtn.disabled = false;
      }, 1500);
    });
  }

  /* ========================================================================
     6. ABOUT SECTION GYM TOUR VIDEO CONTROLS
     ======================================================================== */
  const aboutVideo = document.getElementById('about-tour-video');
  const aboutVideoToggle = document.getElementById('about-video-toggle');
  const aboutVideoIconPause = document.getElementById('about-video-icon-pause');
  const aboutVideoIconPlay = document.getElementById('about-video-icon-play');

  if (aboutVideo && aboutVideoToggle && aboutVideoIconPause && aboutVideoIconPlay) {
    const aboutReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let userPausedVideo = aboutReducedMotion.matches;

    const enforceMuted = () => {
      aboutVideo.muted = true;
      aboutVideo.defaultMuted = true;
      aboutVideo.volume = 0;
    };

    const syncAboutVideoButton = () => {
      const isPaused = aboutVideo.paused;
      aboutVideoIconPause.toggleAttribute('hidden', isPaused);
      aboutVideoIconPlay.toggleAttribute('hidden', !isPaused);
      aboutVideoToggle.setAttribute(
        'aria-label',
        isPaused ? 'Play gym tour video' : 'Pause gym tour video'
      );
      aboutVideoToggle.setAttribute('aria-pressed', String(!isPaused));
    };

    enforceMuted();
    aboutVideo.addEventListener('volumechange', enforceMuted);
    aboutVideo.addEventListener('play', syncAboutVideoButton);
    aboutVideo.addEventListener('pause', syncAboutVideoButton);

    aboutReducedMotion.addEventListener('change', () => {
      if (aboutReducedMotion.matches && !aboutVideo.paused) {
        userPausedVideo = true;
        aboutVideo.pause();
      }
    });

    aboutVideoToggle.addEventListener('click', () => {
      enforceMuted();
      if (aboutVideo.paused) {
        userPausedVideo = false;
        const playAttempt = aboutVideo.play();
        if (playAttempt && typeof playAttempt.catch === 'function') {
          playAttempt.catch(() => {
            syncAboutVideoButton();
          });
        }
      } else {
        userPausedVideo = true;
        aboutVideo.pause();
      }
    });

    if (typeof IntersectionObserver === 'function') {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            if (!userPausedVideo && !aboutReducedMotion.matches && aboutVideo.paused) {
              enforceMuted();
              const playAttempt = aboutVideo.play();
              if (playAttempt && typeof playAttempt.catch === 'function') {
                playAttempt.catch(() => {
                  syncAboutVideoButton();
                });
              }
            }
          } else if (!aboutVideo.paused) {
            aboutVideo.pause();
          }
        },
        { threshold: 0.05 }
      );
      videoObserver.observe(aboutVideo);
    }

    if (aboutReducedMotion.matches || currentRoute !== 'about') {
      aboutVideo.pause();
    } else {
      const initialPlay = aboutVideo.play();
      if (initialPlay && typeof initialPlay.catch === 'function') {
        initialPlay.catch(() => {
          syncAboutVideoButton();
        });
      }
    }

    window.addEventListener('torque:routechange', (event) => {
      if (event.detail && event.detail.route === 'about') {
        if (!userPausedVideo && !aboutReducedMotion.matches && aboutVideo.paused) {
          enforceMuted();
          const playAttempt = aboutVideo.play();
          if (playAttempt && typeof playAttempt.catch === 'function') {
            playAttempt.catch(() => {
              syncAboutVideoButton();
            });
          }
        }
      } else if (!aboutVideo.paused) {
        aboutVideo.pause();
      }
    });
    syncAboutVideoButton();
  }

  /* ========================================================================
     7. HERO HEADLINE TYPING ANIMATION
     ======================================================================== */
  const heroHeadline = document.getElementById('hero-headline');

  if (heroHeadline && heroHeadline.dataset.typed !== 'true') {
    const fullHeadlineText = heroHeadline.textContent.trim();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    heroHeadline.dataset.typed = 'true';

    if (fullHeadlineText && !reducedMotion.matches) {
      const TYPING_SPEED_MS = 85;
      const CURSOR_FADE_DELAY_MS = 450;

      const sizer = document.createElement('span');
      sizer.className = 'hero-headline-sizer';
      sizer.setAttribute('aria-hidden', 'true');
      sizer.textContent = fullHeadlineText;

      const typed = document.createElement('span');
      typed.className = 'hero-headline-typed';
      typed.setAttribute('aria-hidden', 'true');

      heroHeadline.setAttribute('aria-label', fullHeadlineText);
      heroHeadline.replaceChildren(sizer, typed);

      let charIndex = 0;
      let typingTimer = null;

      const finishTyping = () => {
        if (typingTimer !== null) {
          window.clearTimeout(typingTimer);
          typingTimer = null;
        }
        typed.textContent = fullHeadlineText;
        window.setTimeout(() => {
          typed.classList.add('is-done');
        }, CURSOR_FADE_DELAY_MS);
      };

      const stepTyping = () => {
        if (reducedMotion.matches) {
          finishTyping();
          return;
        }
        charIndex += 1;
        typed.textContent = fullHeadlineText.slice(0, charIndex);
        if (charIndex < fullHeadlineText.length) {
          typingTimer = window.setTimeout(stepTyping, TYPING_SPEED_MS);
        } else {
          finishTyping();
        }
      };

      reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches) {
          finishTyping();
        }
      });

      typingTimer = window.setTimeout(stepTyping, TYPING_SPEED_MS);
    }
  }
  /* ========================================================================
     8. MOBILE FOOTER SOCIAL PLACEMENT
     ======================================================================== */
  const footerBrandCol = document.querySelector('.footer-brand-col');
  const footerConnect = document.querySelector('.footer-connect');
  const footerBottomBar = document.querySelector('.footer-bottom-bar');
  const footerBackToTop = document.querySelector('.footer-back-to-top');

  if (footerBrandCol && footerConnect && footerBottomBar && footerBackToTop) {
    const mobileFooterQuery = window.matchMedia('(max-width: 639px)');

    const syncFooterConnectPlacement = () => {
      if (mobileFooterQuery.matches) {
        if (footerConnect.parentElement !== footerBottomBar) {
          footerBottomBar.insertBefore(footerConnect, footerBackToTop);
        }
      } else if (footerConnect.parentElement !== footerBrandCol) {
        footerBrandCol.appendChild(footerConnect);
      }
    };

    mobileFooterQuery.addEventListener('change', syncFooterConnectPlacement);
    syncFooterConnectPlacement();
  }

  /* ========================================================================
     9. SEE IT FOR YOURSELF HORIZONTAL SCROLL ARROWS (DESKTOP)
     ======================================================================== */
  const initSeeItArrows = () => {
    const seeItGrid = document.getElementById('home-see-it-grid');
    const seeItPrev = document.getElementById('home-see-it-prev');
    const seeItNext = document.getElementById('home-see-it-next');

    if (!seeItGrid || !seeItPrev || !seeItNext || seeItGrid.dataset.arrowsBound === 'true') {
      return;
    }

    seeItGrid.dataset.arrowsBound = 'true';
    const seeItReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let settleTimer = null;

    const getSeeItStep = () => {
      const firstItem = seeItGrid.querySelector('.home-see-it-item');
      const styles = window.getComputedStyle(seeItGrid);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 14;
      const itemWidth = firstItem ? firstItem.getBoundingClientRect().width || 200 : 200;
      return Math.round(itemWidth + gap);
    };

    const updateSeeItArrows = () => {
      const maxScroll = Math.max(0, seeItGrid.scrollWidth - seeItGrid.clientWidth);
      const currentLeft = seeItGrid.scrollLeft;
      seeItPrev.disabled = currentLeft <= 2;
      seeItNext.disabled = maxScroll <= 2 || currentLeft >= maxScroll - 2;
    };

    const scrollSeeItBy = (direction) => {
      const maxScroll = Math.max(0, seeItGrid.scrollWidth - seeItGrid.clientWidth);
      if (maxScroll <= 0) {
        updateSeeItArrows();
        return;
      }

      const step = getSeeItStep();
      const targetLeft = Math.max(0, Math.min(maxScroll, seeItGrid.scrollLeft + direction * step));

      if (typeof seeItGrid.scrollTo === 'function') {
        seeItGrid.scrollTo({
          left: targetLeft,
          behavior: seeItReducedMotion.matches ? 'auto' : 'smooth',
        });
      } else {
        seeItGrid.scrollLeft = targetLeft;
      }

      seeItPrev.disabled = targetLeft <= 2;
      seeItNext.disabled = targetLeft >= maxScroll - 2;

      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
      }
      settleTimer = window.setTimeout(() => {
        settleTimer = null;
        updateSeeItArrows();
      }, 360);
    };

    seeItPrev.addEventListener('click', () => scrollSeeItBy(-1));
    seeItNext.addEventListener('click', () => scrollSeeItBy(1));

    seeItGrid.addEventListener('scroll', updateSeeItArrows, { passive: true });
    seeItGrid.addEventListener('scrollend', updateSeeItArrows, { passive: true });
    window.addEventListener('resize', updateSeeItArrows);
    window.addEventListener('load', updateSeeItArrows);
    window.addEventListener('torque:routechange', () => {
      window.requestAnimationFrame(updateSeeItArrows);
    });

    updateSeeItArrows();
  };

  initSeeItArrows();

  /* ========================================================================
     10. HOME REVIEW SLIDER AUTO-ADVANCE (MATCHING BEFIT 7.5S INTERVAL)
     ======================================================================== */
  const reviewTrack = document.getElementById('home-review-track');
  if (reviewTrack) {
    const reviewReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reviewTimer = null;

    const advanceReviewSlider = () => {
      const maxScroll = Math.max(0, reviewTrack.scrollWidth - reviewTrack.clientWidth);
      if (maxScroll <= 2) return;
      const firstSlide = reviewTrack.querySelector('.home-review-slide');
      const styles = window.getComputedStyle(reviewTrack);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 20;
      const step = firstSlide ? firstSlide.getBoundingClientRect().width + gap : 300;
      const nextLeft = reviewTrack.scrollLeft >= maxScroll - 4 ? 0 : Math.min(maxScroll, reviewTrack.scrollLeft + step);
      reviewTrack.scrollTo({
        left: nextLeft,
        behavior: reviewReducedMotion.matches ? 'auto' : 'smooth',
      });
    };

    const startReviewAutoplay = () => {
      if (reviewTimer !== null || reviewReducedMotion.matches) return;
      reviewTimer = window.setInterval(advanceReviewSlider, 7500);
    };

    const stopReviewAutoplay = () => {
      if (reviewTimer !== null) {
        window.clearInterval(reviewTimer);
        reviewTimer = null;
      }
    };

    reviewTrack.addEventListener('mouseenter', stopReviewAutoplay);
    reviewTrack.addEventListener('mouseleave', startReviewAutoplay);
    reviewTrack.addEventListener('focusin', stopReviewAutoplay);
    reviewTrack.addEventListener('focusout', startReviewAutoplay);
    reviewTrack.addEventListener('touchstart', stopReviewAutoplay, { passive: true });
    reviewTrack.addEventListener('touchend', startReviewAutoplay, { passive: true });

    startReviewAutoplay();
  }

  /* ========================================================================
     11. HOME FAQ ACCORDION
     ======================================================================== */
  const faqTriggers = Array.from(document.querySelectorAll('#home-faq .home-faq-trigger'));
  if (faqTriggers.length > 0) {
    const faqReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const closeTimers = new WeakMap();

    faqTriggers.forEach((trigger) => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !isExpanded;
        const pendingTimer = closeTimers.get(panel);
        if (pendingTimer !== undefined) {
          window.clearTimeout(pendingTimer);
          closeTimers.delete(panel);
        }

        trigger.setAttribute('aria-expanded', String(nextExpanded));

        if (nextExpanded) {
          panel.hidden = false;
          void panel.offsetHeight;
          panel.classList.add('is-open');
        } else {
          panel.classList.remove('is-open');
          if (faqReducedMotion.matches) {
            panel.hidden = true;
          } else {
            const timer = window.setTimeout(() => {
              closeTimers.delete(panel);
              if (trigger.getAttribute('aria-expanded') !== 'true') {
                panel.hidden = true;
              }
            }, 260);
            closeTimers.set(panel, timer);
          }
        }
      });
    });
  }
})();
