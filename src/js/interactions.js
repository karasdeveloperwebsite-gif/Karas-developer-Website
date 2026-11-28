/**
 * Karas Ashraf Yaqoub - Client-side Interactive Behaviors
 * Manages Mobile-First Hero Slider, Dedicated Video Player Modal,
 * Media Gallery Lightbox, Project Filtering, Architecture Modals,
 * Resume Viewer, and Clipboard Actions.
 */

import { projectDetailsData } from './language.js';

let currentLang = localStorage.getItem('karas_lang') || 'en';

export function setCurrentLanguage(lang) {
  currentLang = lang;
}

/**
 * Mobile-First Hero Showcase Slider
 */
export function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');

  if (!slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const slideInterval = 6500;

  function showSlide(index) {
    if (index >= slides.length) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = slides.length - 1;
    } else {
      currentIndex = index;
    }

    slides.forEach((slide, i) => {
      if (i === currentIndex) {
        slide.classList.add('active');
        slide.removeAttribute('aria-hidden');
      } else {
        slide.classList.remove('active');
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.classList.remove('active');
        dot.removeAttribute('aria-current');
      }
    });
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, slideInterval);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  // Dots navigation
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      startAutoplay();
    });
  });

  // Buttons navigation with RTL awareness
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) {
        nextSlide();
      } else {
        prevSlide();
      }
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) {
        prevSlide();
      } else {
        nextSlide();
      }
      startAutoplay();
    });
  }

  // Pause on hover
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  // Touch Swipe for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diff = touchStartX - touchEndX;
    const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        // Swiped left
        if (isRtl) prevSlide(); else nextSlide();
      } else {
        // Swiped right
        if (isRtl) nextSlide(); else prevSlide();
      }
      startAutoplay();
    }
  }

  // Keyboard navigation when slider is focused
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) nextSlide(); else prevSlide();
      startAutoplay();
    } else if (e.key === 'ArrowRight') {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) prevSlide(); else nextSlide();
      startAutoplay();
    }
  });

  // Initialize
  showSlide(0);
  startAutoplay();
}

/**
 * Dedicated Video Player Modal (Solves Autoplay & Mobile Video Bugs)
 */
export function initVideoPlayer() {
  const modal = document.getElementById('video-modal');
  const backdrop = document.getElementById('video-backdrop');
  const closeBtn = document.getElementById('video-close-btn');
  const player = document.getElementById('main-video-player');
  const titleEl = document.getElementById('video-modal-title');
  const descEl = document.getElementById('video-modal-desc');
  const badgeEl = document.getElementById('video-modal-badge');

  if (!modal || !player) return;

  function openVideoModal(videoSrc, posterSrc, title, desc, badge) {
    player.src = videoSrc;
    player.poster = posterSrc || '';
    if (titleEl) titleEl.textContent = title || '';
    if (descEl) descEl.textContent = desc || '';
    if (badgeEl) badgeEl.textContent = badge || 'Video';

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    // Explicit user-gesture video play
    const playPromise = player.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn('Autoplay prevented by browser policy, native controls enabled:', err);
        player.controls = true;
      });
    }
  }

  function closeVideoModal() {
    player.pause();
    player.removeAttribute('src');
    player.load();

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  // Delegated click listener for all video triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.video-trigger-btn');
    if (trigger) {
      e.preventDefault();
      const videoSrc = trigger.getAttribute('data-video-src');
      const posterSrc = trigger.getAttribute('data-poster-src');
      const title = trigger.getAttribute('data-video-title');
      const desc = trigger.getAttribute('data-video-desc');
      const badge = trigger.getAttribute('data-video-badge');
      if (videoSrc) {
        openVideoModal(videoSrc, posterSrc, title, desc, badge);
      }
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeVideoModal);
  if (backdrop) backdrop.addEventListener('click', closeVideoModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeVideoModal();
    }
  });
}

/**
 * Image Lightbox Modal (For Event Photos, Testimonial Certificate, Project Screenshots)
 */
export function initLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');
  const mediaContainer = document.getElementById('lightbox-media-container');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxBadge = document.getElementById('lightbox-badge');
  const lightboxCounter = document.getElementById('lightbox-counter');

  if (!lightbox || !mediaContainer) return;

  let galleryItems = [];
  let currentIndex = 0;

  function refreshGalleryItems() {
    const triggers = Array.from(document.querySelectorAll('.gallery-image-trigger'));
    galleryItems = triggers.map(el => ({
      el,
      src: el.getAttribute('data-img-src') || el.querySelector('img')?.getAttribute('src') || '',
      caption: el.getAttribute('data-caption') || el.querySelector('img')?.getAttribute('alt') || '',
      badge: el.getAttribute('data-badge') || 'Photo'
    }));
  }

  function renderItem(index) {
    if (!galleryItems.length) return;
    if (index >= galleryItems.length) currentIndex = 0;
    else if (index < 0) currentIndex = galleryItems.length - 1;
    else currentIndex = index;

    const item = galleryItems[currentIndex];
    mediaContainer.innerHTML = '';

    const imgEl = document.createElement('img');
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    imgEl.className = 'w-auto max-w-full max-h-[75vh] rounded-2xl shadow-2xl border border-[#353A43] object-contain transition-opacity duration-300';
    mediaContainer.appendChild(imgEl);

    if (lightboxCaption) lightboxCaption.textContent = item.caption || '';
    if (lightboxBadge) lightboxBadge.textContent = item.badge || '';
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  }

  function openLightbox(index) {
    refreshGalleryItems();
    renderItem(index);
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
    mediaContainer.innerHTML = '';
  }

  function nextItem() {
    renderItem(currentIndex + 1);
  }

  function prevItem() {
    renderItem(currentIndex - 1);
  }

  // Delegated click listener for image triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.gallery-image-trigger');
    if (trigger) {
      e.preventDefault();
      refreshGalleryItems();
      const idx = galleryItems.findIndex(item => item.el === trigger);
      openLightbox(idx !== -1 ? idx : 0);
    }
  });

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) nextItem(); else prevItem();
    });
  }

  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) prevItem(); else nextItem();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) nextItem(); else prevItem();
    } else if (e.key === 'ArrowRight') {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (isRtl) prevItem(); else nextItem();
    }
  });

  // Touch Swipe for mobile inside Lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        if (isRtl) prevItem(); else nextItem();
      } else {
        if (isRtl) nextItem(); else prevItem();
      }
    }
  }, { passive: true });
}

/**
 * Filter Events & Media Highlights by Category
 */
export function initEventFilters() {
  const filterBtns = document.querySelectorAll('.event-filter-btn');
  const eventCards = document.querySelectorAll('.event-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-event-filter');

      // Update button styling
      filterBtns.forEach(b => {
        b.classList.remove('bg-[#E8B84A]', 'text-[#171A20]', 'border-[#E8B84A]', 'font-bold');
        b.classList.add('bg-[#1E222A]', 'text-[#A8ADB7]', 'border-[#353A43]');
      });
      btn.classList.remove('bg-[#1E222A]', 'text-[#A8ADB7]', 'border-[#353A43]');
      btn.classList.add('bg-[#E8B84A]', 'text-[#171A20]', 'border-[#E8B84A]', 'font-bold');

      // Filter cards
      eventCards.forEach(card => {
        const categories = card.getAttribute('data-event-category') || '';
        if (filter === 'all' || categories.split(' ').includes(filter)) {
          card.classList.remove('hidden');
          card.classList.add('flex');
        } else {
          card.classList.add('hidden');
          card.classList.remove('flex');
        }
      });
    });
  });
}

/**
 * Initialize Project System Architecture Detail Modal
 */
export function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (!modal || !modalBackdrop || !modalCloseBtn) return;

  function openModal(projectId) {
    const rawData = projectDetailsData[projectId];
    if (!rawData) return;
    const data = rawData[currentLang] || rawData['en'];
    if (!data) return;

    // Populate modal fields
    const titleEl = document.getElementById('modal-title');
    const catEl = document.getElementById('modal-category');
    const summaryEl = document.getElementById('modal-summary');
    const challengesEl = document.getElementById('modal-challenges');
    const noticeEl = document.getElementById('modal-notice');
    const coverImg = document.getElementById('modal-cover-img');
    const liveDemoBtn = document.getElementById('modal-live-demo-btn');

    if (titleEl) titleEl.textContent = data.title;
    if (catEl) catEl.textContent = data.category;
    if (summaryEl) summaryEl.textContent = data.summary;
    if (challengesEl) challengesEl.textContent = data.challenges;
    if (noticeEl) noticeEl.textContent = data.statusNotice;

    if (coverImg) {
      if (rawData.coverImage) {
        coverImg.src = rawData.coverImage;
        coverImg.alt = data.title;
        coverImg.classList.remove('hidden');
      } else {
        coverImg.classList.add('hidden');
      }
    }

    if (liveDemoBtn) {
      if (rawData.liveUrl) {
        liveDemoBtn.href = rawData.liveUrl;
        liveDemoBtn.classList.remove('hidden');
      } else {
        liveDemoBtn.classList.add('hidden');
      }
    }

    // Architecture items
    const archContainer = document.getElementById('modal-architecture-list');
    if (archContainer && data.architecture) {
      archContainer.innerHTML = '';
      data.architecture.forEach(item => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-3 text-sm text-[#A8ADB7]';
        li.innerHTML = `
          <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E8B84A]/15 text-[#E8B84A] text-xs shrink-0 mt-0.5 font-mono">✓</span>
          <div>
            <strong class="text-[#F5F1E8] block font-medium">${item.label}</strong>
            <span class="text-[#A8ADB7] text-xs sm:text-sm">${item.desc}</span>
          </div>
        `;
        archContainer.appendChild(li);
      });
    }

    // Tech badges
    const stackContainer = document.getElementById('modal-tech-stack');
    if (stackContainer && data.stack) {
      stackContainer.innerHTML = '';
      data.stack.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-[#1E222A] text-[#E8B84A] border border-[#353A43]';
        span.textContent = tech;
        stackContainer.appendChild(span);
      });
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  // Delegated listener for all project buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project-id]');
    if (btn) {
      e.preventDefault();
      const pId = btn.getAttribute('data-project-id');
      openModal(pId);
    }
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

/**
 * Initialize Resume Preview & Print Modal
 */
export function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const modalBackdrop = document.getElementById('resume-backdrop');
  const closeBtn = document.getElementById('resume-close-btn');
  const printBtn = document.getElementById('resume-print-btn');
  const openButtons = document.querySelectorAll('.open-resume-btn');

  if (!modal || !modalBackdrop || !closeBtn) return;

  function openResume() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  openButtons.forEach(btn => btn.addEventListener('click', openResume));
  closeBtn.addEventListener('click', closeResume);
  modalBackdrop.addEventListener('click', closeResume);

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeResume();
    }
  });
}

/**
 * Initialize Project Filter Tabs
 */
export function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update button styles
      filterBtns.forEach(b => {
        b.classList.remove('bg-[#E8B84A]', 'text-[#171A20]', 'border-[#E8B84A]', 'font-bold');
        b.classList.add('bg-[#1E222A]', 'text-[#A8ADB7]', 'border-[#353A43]');
      });
      btn.classList.remove('bg-[#1E222A]', 'text-[#A8ADB7]', 'border-[#353A43]');
      btn.classList.add('bg-[#E8B84A]', 'text-[#171A20]', 'border-[#E8B84A]', 'font-bold');

      // Filter cards
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category') || '';
        if (filter === 'all' || category.includes(filter)) {
          card.classList.remove('hidden');
          card.classList.add('flex');
        } else {
          card.classList.add('hidden');
          card.classList.remove('flex');
        }
      });
    });
  });
}

/**
 * Initialize Contact Form with Direct Mailto Fallback
 */
export function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status-msg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]')?.value || '';
    const email = form.querySelector('[name="email"]')?.value || '';
    const subject = form.querySelector('[name="subject"]')?.value || 'New Project Inquiry';
    const message = form.querySelector('[name="message"]')?.value || '';

    // Generate direct mailto link to official address
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject Message:\n${message}`);
    const mailtoUrl = `mailto:karasdeveloperwebsite@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;

    if (statusMsg) {
      statusMsg.className = 'p-4 rounded-xl text-xs sm:text-sm bg-emerald-500/15 border border-emerald-500/30 text-emerald-300';
      statusMsg.textContent = currentLang === 'ar'
        ? 'جاري تجهيز رسالتك عبر البريد الإلكتروني...'
        : 'Preparing your email client...';
      statusMsg.classList.remove('hidden');
    }

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 400);
  });
}

/**
 * Clipboard Copy for Contact Channels
 */
export function initClipboard() {
  const copyButtons = document.querySelectorAll('[data-copy-target]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy-target');
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const textToCopy = targetEl.getAttribute('data-raw-value') || targetEl.textContent;
      navigator.clipboard.writeText(textToCopy.trim()).then(() => {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = `<span class="text-emerald-400 font-mono text-xs">Copied!</span>`;
        setTimeout(() => {
          btn.innerHTML = originalHtml;
        }, 2000);
      }).catch(err => {
        console.error('Copy failed:', err);
      });
    });
  });
}

/**
 * Scroll Reveal Effects Observer
 */
export function initScrollEffects() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}
