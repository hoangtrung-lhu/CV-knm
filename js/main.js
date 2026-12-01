/* ==========================================================================
   PORTFOLIO INTERACTIVITY & CANVAS ORGANIC PORTRAIT MASK
   Author: Đặng Nguyễn Hoàng Trung
   ========================================================================== */

(() => {
  'use strict';

  const state = {
    lang: 'vi',
    activeFilter: 'all',
    isArtOnTop: false, // false => Real photo on top, Art sketch revealed underneath
    modalItem: null
  };

  // DOM References
  const navbar = document.getElementById('navbar');
  const langToggle = document.getElementById('langToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const achievementsGrid = document.getElementById('achievementsGrid');
  const skillsGrid = document.getElementById('skillsGrid');
  const projectsGrid = document.getElementById('projectsGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const swapLayerBtn = document.getElementById('swapLayerBtn');
  const layerStatus = document.getElementById('layerStatus');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const toastEl = document.getElementById('toast');

  // Modal Elements
  const modal = document.getElementById('detailModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalImage = document.getElementById('modalImage');
  const modalTime = document.getElementById('modalTime');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalTech = document.getElementById('modalTech');
  const modalDemoLink = document.getElementById('modalDemoLink');
  const modalRepoLink = document.getElementById('modalRepoLink');
  const modalActions = document.getElementById('modalActions');

  let toastTimer = null;
  let revealObserver = null;

  /* --------------------------------------------------------------------------
     1. BILINGUAL TRANSLATION ENGINE (VI / EN)
     -------------------------------------------------------------------------- */
  function t(key) {
    const dict = window.PORTFOLIO_I18N[state.lang] || window.PORTFOLIO_I18N.vi;
    return dict[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key === 'hero.layerReal' || key === 'hero.layerArt') return;
      el.textContent = t(key);
    });

    updateLayerStatusText();

    // Update lang toggle pills
    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('active', opt.dataset.lang === state.lang);
    });

    renderAchievements();
    renderSkills();
    renderProjects();
  }

  function updateLayerStatusText() {
    if (!layerStatus) return;
    layerStatus.textContent = state.isArtOnTop ? t('hero.layerArt') : t('hero.layerReal');
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      state.lang = state.lang === 'vi' ? 'en' : 'vi';
      applyTranslations();
      if (state.modalItem) {
        openModal(state.modalItem.type, state.modalItem.id);
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. DYNAMIC RENDERERS (Achievements, Skills, Projects)
     -------------------------------------------------------------------------- */
  function renderAchievements() {
    if (!achievementsGrid || !window.ACHIEVEMENTS_DATA) return;
    const lang = state.lang;

    achievementsGrid.innerHTML = window.ACHIEVEMENTS_DATA.map((item) => `
      <article class="achievement-card reveal is-visible">
        <div class="achievement-thumb">
          <img src="${item.image}" alt="${item.title[lang]}" loading="lazy" />
          <span class="time-badge">${item.time}</span>
        </div>
        <div class="achievement-body">
          <h3 class="achievement-title">${item.title[lang]}</h3>
          <p class="achievement-desc">${item.desc[lang]}</p>
          <div class="achievement-footer">
            <span class="achievement-tag">${item.category[lang]}</span>
            <button type="button" class="btn btn-pill btn-dark btn-detail-sm" data-modal-type="achievement" data-modal-id="${item.id}">
              ${t('achievements.viewBtn')}
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderSkills() {
    if (!skillsGrid || !window.SKILLS_DATA) return;
    const lang = state.lang;

    skillsGrid.innerHTML = window.SKILLS_DATA.map((group) => `
      <article class="skill-card reveal is-visible">
        <div class="skill-thumb">
          <img src="${group.image}" alt="${group.title[lang]}" loading="lazy" />
        </div>
        <div class="skill-body">
          <div class="skill-card-head">
            <span class="skill-icon-box" aria-hidden="true">${group.icon}</span>
            <h3 class="skill-group-title">${group.title[lang]}</h3>
          </div>
          <div class="skill-badges">
            ${group.items.map((skill) => `<span class="skill-badge">${skill}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderProjects() {
    if (!projectsGrid || !window.PROJECTS_DATA) return;
    const lang = state.lang;

    projectsGrid.innerHTML = window.PROJECTS_DATA.map((proj) => {
      const hidden = state.activeFilter !== 'all' && proj.category !== state.activeFilter;
      const demoHtml = proj.demoUrl
        ? `<a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" class="icon-link">DEMO &nearr;</a>`
        : '';
      const repoHtml = proj.repoUrl
        ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="icon-link">GITHUB &nearr;</a>`
        : '';

      return `
        <article class="project-card reveal is-visible ${hidden ? 'is-hidden' : ''}" data-category="${proj.category}">
          <div class="project-thumb">
            <img src="${proj.image}" alt="${proj.title[lang]}" loading="lazy" />
          </div>
          <div class="project-body">
            <div class="project-meta-top">
              <span class="project-time">${proj.time}</span>
              <span class="project-cat-label">${proj.categoryLabel[lang]}</span>
            </div>
            <h3 class="project-title">${proj.title[lang]}</h3>
            <p class="project-desc">${proj.desc[lang]}</p>
            <div class="project-tags">
              ${proj.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join('')}
            </div>
            <div class="project-footer">
              <button type="button" class="btn btn-pill btn-teal btn-details" data-modal-type="project" data-modal-id="${proj.id}">
                ${t('projects.detailsBtn')}
              </button>
              <div class="project-quick-links">
                ${demoHtml}
                ${repoHtml}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     3. PROJECT FILTER TABS
     -------------------------------------------------------------------------- */
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeFilter = tab.dataset.filter;
      filterTabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      document.querySelectorAll('.project-card').forEach((card) => {
        const match = state.activeFilter === 'all' || card.dataset.category === state.activeFilter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* --------------------------------------------------------------------------
     4. DETAIL MODAL (Projects & Achievements)
     -------------------------------------------------------------------------- */
  function openModal(type, id) {
    const list = type === 'achievement' ? window.ACHIEVEMENTS_DATA : window.PROJECTS_DATA;
    const item = list.find((entry) => entry.id === id);
    if (!item) return;

    state.modalItem = { type, id };
    const lang = state.lang;

    modalImage.src = item.image;
    modalImage.alt = item.title[lang];
    modalTime.textContent = item.time;
    modalCategory.textContent = type === 'achievement' ? item.category[lang] : item.categoryLabel[lang];
    modalTitle.textContent = item.title[lang];
    modalDesc.textContent = item.desc[lang];

    const features = item.highlights ? item.highlights[lang] : [];
    modalFeatures.innerHTML = features.map((f) => `<li>${f}</li>`).join('');

    const tags = item.tags || [];
    modalTech.innerHTML = tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join('');

    const hasDemo = Boolean(item.demoUrl);
    const hasRepo = Boolean(item.repoUrl);
    modalDemoLink.style.display = hasDemo ? 'inline-flex' : 'none';
    modalRepoLink.style.display = hasRepo ? 'inline-flex' : 'none';
    modalActions.style.display = hasDemo || hasRepo ? 'flex' : 'none';
    if (hasDemo) modalDemoLink.href = item.demoUrl;
    if (hasRepo) modalRepoLink.href = item.repoUrl;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    state.modalItem = null;
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal-id]');
    if (trigger) {
      openModal(trigger.dataset.modalType, trigger.dataset.modalId);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  /* --------------------------------------------------------------------------
     5. INTERACTIVE HERO PORTRAIT CANVAS (Lerp Organic Mask + Glowing Rim)
     -------------------------------------------------------------------------- */
  function initPortraitCanvas() {
    const stage = document.getElementById('portraitStage');
    const canvas = document.getElementById('portraitCanvas');
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    const revealCanvas = document.createElement('canvas');
    const revealCtx = revealCanvas.getContext('2d');
    const glowCanvas = document.createElement('canvas');
    const glowCtx = glowCanvas.getContext('2d');

    const realImg = new Image();
    const artImg = new Image();
    let loadedCount = 0;

    const physics = {
      width: 480,
      height: 480,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      active: false,
      targetX: 240,
      targetY: 200,
      curX: 240,
      curY: 200,
      targetRadius: 0,
      curRadius: 0,
      maxRadius: 96,
      trail: [],
      time: 0,
      swapFlash: 0
    };

    function resizeCanvas() {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      physics.dpr = Math.min(window.devicePixelRatio || 1, 2);
      physics.width = rect.width;
      physics.height = rect.height;
      physics.maxRadius = Math.max(68, Math.min(115, rect.width * 0.22));

      const pw = Math.round(rect.width * physics.dpr);
      const ph = Math.round(rect.height * physics.dpr);
      [canvas, revealCanvas, glowCanvas].forEach((c) => {
        c.width = pw;
        c.height = ph;
      });
    }

    function drawOrganicBlobPath(targetCtx, cx, cy, baseR, time, seedOffset) {
      const points = 42;
      targetCtx.beginPath();
      for (let i = 0; i <= points; i++) {
        const theta = (i / points) * Math.PI * 2;
        const wobble =
          Math.sin(theta * 3 + time * 2.2 + seedOffset) * 0.12 +
          Math.cos(theta * 5 - time * 1.7 + seedOffset * 1.3) * 0.08 +
          Math.sin(theta * 7 + time * 2.9) * 0.04;
        const r = baseR * (1 + wobble);
        const px = cx + Math.cos(theta) * r;
        const py = cy + Math.sin(theta) * r;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.closePath();
    }

    function buildCombinedMask(targetCtx, time) {
      // Draw trailing organic blobs from oldest to newest
      for (let i = 0; i < physics.trail.length; i++) {
        const pt = physics.trail[i];
        const ageFactor = (i + 1) / physics.trail.length;
        const r = physics.curRadius * (0.38 + 0.62 * ageFactor);
        if (r > 2) {
          drawOrganicBlobPath(targetCtx, pt.x, pt.y, r, time + i * 0.25, i * 0.8);
          targetCtx.fill();
        }
      }
      // Primary cursor blob
      if (physics.curRadius > 2) {
        drawOrganicBlobPath(targetCtx, physics.curX, physics.curY, physics.curRadius, time, 0);
        targetCtx.fill();
      }
    }

    function renderFrame() {
      physics.time += 0.016;

      // Lerp cursor position & radius for smooth fluid lag
      const posEase = 0.16;
      const radEase = physics.active ? 0.14 : 0.1;
      physics.curX += (physics.targetX - physics.curX) * posEase;
      physics.curY += (physics.targetY - physics.curY) * posEase;
      physics.curRadius += (physics.targetRadius - physics.curRadius) * radEase;

      if (physics.curRadius > 2.5) {
        physics.trail.push({ x: physics.curX, y: physics.curY });
        if (physics.trail.length > 10) physics.trail.shift();
      } else if (physics.trail.length > 0) {
        physics.trail.shift();
      }

      if (physics.swapFlash > 0.01) {
        physics.swapFlash *= 0.88;
      } else {
        physics.swapFlash = 0;
      }

      if (loadedCount === 2) {
        const w = canvas.width;
        const h = canvas.height;
        const topImg = state.isArtOnTop ? artImg : realImg;
        const bottomImg = state.isArtOnTop ? realImg : artImg;

        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(topImg, 0, 0, w, h);

        if (physics.curRadius > 2.5) {
          // 1. Mask bottom layer inside organic trail
          revealCtx.clearRect(0, 0, w, h);
          revealCtx.save();
          revealCtx.scale(physics.dpr, physics.dpr);
          revealCtx.fillStyle = '#000';
          buildCombinedMask(revealCtx, physics.time);
          revealCtx.restore();

          revealCtx.save();
          revealCtx.globalCompositeOperation = 'source-in';
          revealCtx.drawImage(bottomImg, 0, 0, w, h);
          revealCtx.restore();

          ctx.drawImage(revealCanvas, 0, 0);

          // 2. Thin glowing amber/orange border clipped strictly to portrait silhouette
          glowCtx.clearRect(0, 0, w, h);
          glowCtx.save();
          glowCtx.scale(physics.dpr, physics.dpr);
          glowCtx.lineWidth = 2.4;
          glowCtx.strokeStyle = '#F59E0B';
          glowCtx.shadowColor = '#F97316';
          glowCtx.shadowBlur = 14;
          drawOrganicBlobPath(glowCtx, physics.curX, physics.curY, physics.curRadius, physics.time, 0);
          glowCtx.stroke();

          // Inner warm highlight stroke
          glowCtx.lineWidth = 1.1;
          glowCtx.strokeStyle = '#FDE68A';
          glowCtx.shadowBlur = 0;
          glowCtx.stroke();
          glowCtx.restore();

          // Keep glowing stroke strictly inside the portrait cutout silhouette
          glowCtx.save();
          glowCtx.globalCompositeOperation = 'destination-in';
          glowCtx.drawImage(topImg, 0, 0, w, h);
          glowCtx.restore();

          ctx.drawImage(glowCanvas, 0, 0);
        }

        // Subtle swap pulse overlay clipped to portrait silhouette
        if (physics.swapFlash > 0.01) {
          glowCtx.clearRect(0, 0, w, h);
          glowCtx.fillStyle = `rgba(245, 158, 11, ${physics.swapFlash * 0.35})`;
          glowCtx.fillRect(0, 0, w, h);
          glowCtx.save();
          glowCtx.globalCompositeOperation = 'destination-in';
          glowCtx.drawImage(topImg, 0, 0, w, h);
          glowCtx.restore();
          ctx.drawImage(glowCanvas, 0, 0);
        }
      }

      requestAnimationFrame(renderFrame);
    }

    function updatePointerFromEvent(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      physics.targetX = clientX - rect.left;
      physics.targetY = clientY - rect.top;
      physics.targetRadius = physics.maxRadius;
      physics.active = true;
      stage.classList.add('is-interacting');
    }

    function releasePointer() {
      physics.active = false;
      physics.targetRadius = 0;
      stage.classList.remove('is-interacting');
    }

    stage.addEventListener('pointerenter', (e) => {
      physics.curX = e.clientX - stage.getBoundingClientRect().left;
      physics.curY = e.clientY - stage.getBoundingClientRect().top;
      updatePointerFromEvent(e.clientX, e.clientY);
    });

    stage.addEventListener('pointermove', (e) => {
      updatePointerFromEvent(e.clientX, e.clientY);
    });

    stage.addEventListener('pointerleave', releasePointer);
    stage.addEventListener('pointercancel', releasePointer);

    // Touch support for mobile devices
    stage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        const touch = e.touches[0];
        const rect = stage.getBoundingClientRect();
        physics.curX = touch.clientX - rect.left;
        physics.curY = touch.clientY - rect.top;
        updatePointerFromEvent(touch.clientX, touch.clientY);
      }
    }, { passive: true });

    stage.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        updatePointerFromEvent(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    stage.addEventListener('touchend', releasePointer);

    if (swapLayerBtn) {
      swapLayerBtn.addEventListener('click', () => {
        state.isArtOnTop = !state.isArtOnTop;
        physics.swapFlash = 1;
        swapLayerBtn.classList.toggle('is-art-top', state.isArtOnTop);
        updateLayerStatusText();
      });
    }

    function onImgLoad() {
      loadedCount += 1;
      if (loadedCount === 2) {
        resizeCanvas();
      }
    }

    realImg.onload = onImgLoad;
    artImg.onload = onImgLoad;
    realImg.src = canvas.dataset.realSrc;
    artImg.src = canvas.dataset.artSrc;

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    requestAnimationFrame(renderFrame);
  }

  /* --------------------------------------------------------------------------
     6. COPY TO CLIPBOARD + TOAST NOTIFICATION
     -------------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`${t('contact.copiedToast')}${text}`);
      }).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(`${t('contact.copiedToast')}${text}`);
    } catch (_) {
      showToast(text);
    }
    document.body.removeChild(temp);
  }

  document.querySelectorAll('.contact-item').forEach((card) => {
    card.addEventListener('click', (e) => {
      const valueToCopy = card.getAttribute('data-copy');
      const clickedAnchor = e.target.closest('a');
      const clickedCopyBtn = e.target.closest('[data-copy-btn]');

      // Allow mailto:/tel:/external GitHub links to open naturally unless copy badge was clicked
      if (clickedAnchor && !clickedCopyBtn) {
        copyText(valueToCopy);
        return;
      }

      if (valueToCopy) {
        copyText(valueToCopy);
      }
    });
  });

  /* --------------------------------------------------------------------------
     7. NAVIGATION, MOBILE DRAWER, BACK TO TOP & SCROLL REVEAL
     -------------------------------------------------------------------------- */
  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    }
  }, { passive: true });

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', open);
      mobileMenuBtn.classList.toggle('open', open);
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     INITIALIZE
     -------------------------------------------------------------------------- */
  applyTranslations();
  initPortraitCanvas();
  initScrollReveal();
})();
