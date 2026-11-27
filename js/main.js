(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Menu mobile acessível
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const navMobile = document.getElementById('nav-mobile');

  if (menuToggle && navMobile) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
      navMobile.hidden = true;
    };

    const openMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Fechar menu de navegação');
      navMobile.hidden = false;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Indicação da seção ativa no menu desktop
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === id) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. Lightbox acessível (mapa aéreo + perspectivas ilustrativas)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const closeTriggers = document.querySelectorAll('[data-lightbox-close]');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));

  // Evita duplicar a mesma imagem (ex.: portaria aparece no hero e na galeria)
  const items = [];
  const srcToIndex = new Map();

  triggers.forEach((trigger) => {
    const src = trigger.getAttribute('data-src');
    const caption = trigger.getAttribute('data-caption') || '';
    if (!src) return;
    if (!srcToIndex.has(src)) {
      srcToIndex.set(src, items.length);
      items.push({ src, caption });
    }
  });

  let currentIndex = 0;
  let lastFocusedElement = null;

  const renderSlide = (index) => {
    if (!items.length) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentIndex + 1} / ${items.length}`;
  };

  const openLightbox = (src, triggerEl) => {
    if (!lightbox || !srcToIndex.has(src)) return;
    lastFocusedElement = triggerEl;
    renderSlide(srcToIndex.get(src));
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = lightbox.querySelector('.lightbox__close');
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(trigger.getAttribute('data-src'), trigger);
    });
  });

  closeTriggers.forEach((el) => el.addEventListener('click', closeLightbox));

  if (prevBtn) {
    prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      renderSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      renderSlide(currentIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     4. Cópia rápida de telefone e e-mail com aviso acessível
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimeout = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  };

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      if (!value) return;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement('textarea');
          temp.value = value;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast(`Copiado: ${value}`);
      } catch {
        showToast('Não foi possível copiar automaticamente.');
      }
    });
  });
})();
