/**
 * ====================================================================
 * 共享工具与组件模块 (Shared Academic UI Utilities, i18n, Modal & Lightbox)
 * ====================================================================
 */

window.AcademicUI = (function () {
  const LANG_STORAGE_KEY = 'academic_lang';
  let currentLang = readInitialLang();
  const langListeners = [];
  let activeScrollObserver = null;
  let activeScrollHandler = null;

  let currentGallery = [];
  let currentGalleryIndex = 0;
  let currentModalPaperId = null;
  let currentModalPaperIds = [];
  let lastFocusedBeforeModal = null;
  let lastFocusedBeforeLightbox = null;
  let toastTimer = null;
  let overlayKeysBound = false;

  function readInitialLang() {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const qLang = new URLSearchParams(window.location.search).get('lang');
        if (qLang === 'en' || qLang === 'zh') return qLang;
      }
      if (typeof localStorage !== 'undefined') {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (saved === 'en' || saved === 'zh') return saved;
      }
    } catch (e) {
      // Ignore storage access errors under restricted contexts
    }
    return 'zh';
  }

  function syncHtmlLangAttr() {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    }
  }

  function getLang() {
    return currentLang;
  }

  function t(zhText, enText) {
    return currentLang === 'en' ? enText : zhText;
  }

  const SECTION_ICONS = {
    about: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    news: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h4M8 17h8"/>',
    papers: '<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    education: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12.5v4.5c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 10v6"/>',
    abstract: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    highlights: '<path d="M12 3l2.2 5.2L19.5 10l-5.3 2.2L12 17.5l-2.2-5.3L4.5 10l5.3-1.8z"/>',
    figures: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15l3.2-3.2a1 1 0 0 1 1.4 0L14 14l2.2-2.2a1 1 0 0 1 1.4 0L19 13.5"/><circle cx="8.5" cy="8.5" r="1.2"/>',
    background: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
    method: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/><path d="M11 7.5h4a1.5 1.5 0 0 1 1.5 1.5v4M7.5 11v4A1.5 1.5 0 0 0 9 16.5h4"/>',
    results: '<path d="M4 20h16M7 16v-4M12 16V8M17 16v-6"/>',
    bibtex: '<path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.5-1.5 4-4 4.5M19 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.5-1.5 4-4 4.5"/>'
  };

  function renderSectionBadge(num, iconKey) {
    const iconPaths = SECTION_ICONS[iconKey] || SECTION_ICONS.abstract;
    return `
      <span class="sec-num" aria-hidden="true">
        <span class="sec-num-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPaths}</svg>
        </span>
        <span class="sec-num-code">${escapeHtml(num)}</span>
      </span>
    `;
  }

  function pick(obj, baseField, fallback) {
    if (!obj) return fallback;
    if (currentLang === 'en') {
      const enVal = obj[`${baseField}_en`];
      if (enVal !== undefined && enVal !== null && !(typeof enVal === 'string' && enVal === '')) {
        return enVal;
      }
    }
    const baseVal = obj[baseField];
    if (baseVal !== undefined && baseVal !== null && !(typeof baseVal === 'string' && baseVal === '')) {
      return baseVal;
    }
    return fallback;
  }

  function setLang(nextLang) {
    const normalized = nextLang === 'en' ? 'en' : 'zh';
    if (normalized === currentLang) {
      syncHtmlLangAttr();
      return;
    }

    currentLang = normalized;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      }
    } catch (e) {
      // Ignore storage errors
    }
    syncHtmlLangAttr();

    langListeners.forEach((cb) => {
      try {
        cb(currentLang);
      } catch (err) {
        console.error('onLangChange listener error:', err);
      }
    });

    // Keep open modal synchronized without closing
    const modal = typeof document !== 'undefined' ? document.getElementById('paper-detail-modal') : null;
    if (modal && modal.classList.contains('is-open') && currentModalPaperId) {
      const papers = (window.ACADEMIC_DATA && window.ACADEMIC_DATA.papers) || [];
      const paper = papers.find((p) => p.id === currentModalPaperId);
      if (paper) {
        updateModalChromeLabels();
        renderPaperModalContent(paper, { preserveScroll: true });
      }
    }

    // Keep open lightbox synchronized
    const lb = typeof document !== 'undefined' ? document.getElementById('clean-lightbox') : null;
    if (lb && lb.classList.contains('is-open')) {
      updateLightboxChromeLabels();
      renderLightboxSlide();
    }
  }

  function onLangChange(cb) {
    if (typeof cb === 'function') {
      langListeners.push(cb);
    }
  }

  function renderLangToggle() {
    const isZh = currentLang !== 'en';
    const ariaLabel = t('切换中英文语言', 'Switch display language');
    return `
      <div class="site-lang-switch" role="group" aria-label="${escapeHtml(ariaLabel)}">
        <button type="button" class="site-lang-btn${isZh ? ' is-active' : ''}" data-site-lang="zh" aria-pressed="${isZh}" onclick="AcademicUI.setLang('zh')">中文</button>
        <span class="site-lang-sep" aria-hidden="true">/</span>
        <button type="button" class="site-lang-btn${!isZh ? ' is-active' : ''}" data-site-lang="en" aria-pressed="${!isZh}" onclick="AcademicUI.setLang('en')">EN</button>
      </div>
    `;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatMarkdownBold(text) {
    return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function isValidLink(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    return trimmed !== '' && trimmed !== '#';
  }

  function getProjectLinkLabel(url, shortMode) {
    const val = String(url || '');
    if (/dl\.acm\.org|doi\.org/i.test(val)) {
      return shortMode ? 'ACM DL' : 'ACM DL / DOI';
    }
    if (/acmsocc\.org/i.test(val)) {
      return shortMode ? 'Program' : t('会议日程与议题', 'Conference Program');
    }
    if (/arxiv\.org\/abs\//i.test(val)) return 'arXiv';
    return shortMode ? t('主页', 'Project') : t('项目主页', 'Project Page');
  }

  function formatVenueShortWithYear(paper) {
    const venueLabel = paper.venue_short || paper.venue || '';
    const yearStr = paper.year ? String(paper.year) : '';
    if (!venueLabel) return escapeHtml(yearStr);
    const hasYearAlready = yearStr && venueLabel.includes(yearStr);
    return `<em class="venue-name">${escapeHtml(venueLabel)}</em>${!hasYearAlready && yearStr ? `<span class="venue-year">, ${escapeHtml(yearStr)}</span>` : ''}`;
  }

  function formatVenueFullWithYear(paper) {
    const venueFull = paper.venue || '';
    const venueShort = paper.venue_short || '';
    const yearStr = paper.year ? String(paper.year) : '';
    const prefix = t('发表于 ', 'In ');
    const shortPart = venueShort ? ` (${escapeHtml(venueShort)})` : '';
    const hasYear = yearStr && (venueFull.includes(yearStr) || venueShort.includes(yearStr));
    return `${prefix}<em>${escapeHtml(venueFull)}</em>${shortPart}${!hasYear && yearStr ? `, ${escapeHtml(yearStr)}` : ''}.`;
  }

  function renderBadges(badges, wrapperClass, useInlineSpan) {
    if (!badges || badges.length === 0) return '';
    const tag = useInlineSpan ? 'span' : 'div';
    const items = badges
      .map((b) => {
        const isHonor = /oral|spotlight|best|award|vision/i.test(b);
        return `<span class="venue-badge${isHonor ? ' is-honor' : ''}">${escapeHtml(b)}</span>`;
      })
      .join('');
    return `<${tag} class="${wrapperClass}">${items}</${tag}>`;
  }

  function formatAuthors(authors) {
    return (authors || [])
      .map((a) => {
        const name = escapeHtml(a.name);
        let noteText = pick(a, 'note', '');
        if (currentLang === 'en' && !a.note_en && noteText === '第一作者') {
          noteText = 'First Author';
        }
        const note = noteText ? `<span class="author-note"> (${escapeHtml(noteText)})</span>` : '';
        return a.highlight ? `<strong>${name}</strong>${note}` : `${name}${note}`;
      })
      .join(', ');
  }

  function syncBodyScrollLock() {
    const lb = document.getElementById('clean-lightbox');
    const modal = document.getElementById('paper-detail-modal');
    const isAnyOpen =
      (lb && lb.classList.contains('is-open')) ||
      (modal && modal.classList.contains('is-open'));
    document.body.style.overflow = isAnyOpen ? 'hidden' : '';
  }

  function bindGlobalOverlayKeys() {
    if (overlayKeysBound) return;
    document.addEventListener('keydown', (e) => {
      const lb = document.getElementById('clean-lightbox');
      const isLbOpen = Boolean(lb && lb.classList.contains('is-open'));
      if (isLbOpen) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
        return;
      }

      const modal = document.getElementById('paper-detail-modal');
      const isModalOpen = Boolean(modal && modal.classList.contains('is-open'));
      if (isModalOpen && e.key === 'Escape') {
        closePaperModal();
      }
    });
    overlayKeysBound = true;
  }

  function showToast(message) {
    let toast = document.getElementById('clean-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'clean-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || t('已复制到剪贴板', 'Copied to clipboard'));
    } catch (e) {
      showToast(t('复制失败，请手动选中文本复制', 'Copy failed. Please select and copy manually.'));
    }
    document.body.removeChild(ta);
  }

  function copyText(text, successMsg) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || t('已复制到剪贴板', 'Copied to clipboard')),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function copyBibtex(paperId) {
    const data = window.ACADEMIC_DATA;
    const paper = data && data.papers ? data.papers.find((p) => p.id === paperId) : null;
    if (!paper || !paper.bibtex) return;
    copyText(paper.bibtex, t('BibTeX 已复制到剪贴板', 'BibTeX copied to clipboard'));
  }

  /* ====================================================================
     图片高清灯箱画廊 (Lightbox Gallery)
     ==================================================================== */
  function updateLightboxChromeLabels() {
    const lb = document.getElementById('clean-lightbox');
    const closeBtn = document.getElementById('lightbox-close-btn');
    const prevBtn = document.getElementById('lightbox-prev-btn');
    const nextBtn = document.getElementById('lightbox-next-btn');
    if (lb) lb.setAttribute('aria-label', t('配图高清预览', 'Figure High-Resolution Preview'));
    if (closeBtn) closeBtn.setAttribute('aria-label', t('关闭大图预览', 'Close preview'));
    if (prevBtn) prevBtn.setAttribute('aria-label', t('上一张配图', 'Previous figure'));
    if (nextBtn) nextBtn.setAttribute('aria-label', t('下一张配图', 'Next figure'));
  }

  function ensureLightboxDom() {
    let lb = document.getElementById('clean-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'clean-lightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      document.body.appendChild(lb);
    }

    if (!lb.dataset.initialized) {
      lb.innerHTML = `
        <div class="lightbox-topbar">
          <span id="lightbox-counter" class="lightbox-counter"></span>
          <button type="button" id="lightbox-close-btn" class="lightbox-close">&times;</button>
        </div>
        <div class="lightbox-stage">
          <button type="button" id="lightbox-prev-btn" class="lightbox-nav lightbox-prev">&#8249;</button>
          <img id="lightbox-img" src="" alt="" />
          <button type="button" id="lightbox-next-btn" class="lightbox-nav lightbox-next">&#8250;</button>
        </div>
        <div id="lightbox-caption" class="lightbox-caption"></div>
      `;
      lb.dataset.initialized = 'true';

      lb.addEventListener('click', (e) => {
        if (e.target === lb || e.target.classList.contains('lightbox-stage')) {
          closeLightbox();
        }
      });
      document.getElementById('lightbox-close-btn').addEventListener('click', closeLightbox);
      document.getElementById('lightbox-prev-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        stepLightbox(-1);
      });
      document.getElementById('lightbox-next-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        stepLightbox(1);
      });
    }

    updateLightboxChromeLabels();
    bindGlobalOverlayKeys();
    return lb;
  }

  function renderLightboxSlide() {
    const item = currentGallery[currentGalleryIndex];
    if (!item) return;

    const img = document.getElementById('lightbox-img');
    const counter = document.getElementById('lightbox-counter');
    const captionEl = document.getElementById('lightbox-caption');
    const prevBtn = document.getElementById('lightbox-prev-btn');
    const nextBtn = document.getElementById('lightbox-next-btn');

    const title = pick(item, 'title', '') || '';
    const caption = pick(item, 'caption', '') || '';

    img.src = item.image || item.src || '';
    img.alt = title || 'Figure';

    const total = currentGallery.length;
    counter.textContent = total > 1
      ? `Figure ${currentGalleryIndex + 1} / ${total}`
      : t('图表高清预览', 'Figure Preview');

    if (title || caption) {
      captionEl.innerHTML = `<strong>Figure ${currentGalleryIndex + 1}.</strong> ${escapeHtml(title)}${title && caption ? ' — ' : ''}${escapeHtml(caption)}`;
      captionEl.style.display = 'block';
    } else {
      captionEl.style.display = 'none';
    }

    const showNav = total > 1;
    prevBtn.style.display = showNav ? 'flex' : 'none';
    nextBtn.style.display = showNav ? 'flex' : 'none';
  }

  function openPaperLightbox(paperId, figIndex) {
    const data = window.ACADEMIC_DATA;
    const paper = data && data.papers ? data.papers.find((p) => p.id === paperId) : null;
    if (!paper || !paper.figures || paper.figures.length === 0) return;

    lastFocusedBeforeLightbox = document.activeElement || null;
    currentGallery = paper.figures;
    currentGalleryIndex = Math.max(0, Math.min(figIndex || 0, currentGallery.length - 1));

    const lb = ensureLightboxDom();
    renderLightboxSlide();
    lb.classList.add('is-open');
    syncBodyScrollLock();
    document.getElementById('lightbox-close-btn').focus();
  }

  function stepLightbox(delta) {
    if (currentGallery.length <= 1) return;
    currentGalleryIndex = (currentGalleryIndex + delta + currentGallery.length) % currentGallery.length;
    renderLightboxSlide();
  }

  function closeLightbox() {
    const lb = document.getElementById('clean-lightbox');
    if (lb) {
      lb.classList.remove('is-open');
      syncBodyScrollLock();
      if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
        lastFocusedBeforeLightbox.focus();
      }
      lastFocusedBeforeLightbox = null;
    }
  }

  /* ====================================================================
     论文详情弹窗 (Paper Detail Modal)
     ==================================================================== */
  function updateModalChromeLabels() {
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');
    const standaloneLink = document.getElementById('modal-standalone-link');
    const closeBtn = document.getElementById('paper-modal-close-btn');
    if (prevBtn) {
      prevBtn.innerHTML = `&lsaquo; ${t('上一篇', 'Prev')}`;
      prevBtn.setAttribute('aria-label', t('上一篇论文', 'Previous paper'));
    }
    if (nextBtn) {
      nextBtn.innerHTML = `${t('下一篇', 'Next')} &rsaquo;`;
      nextBtn.setAttribute('aria-label', t('下一篇论文', 'Next paper'));
    }
    if (standaloneLink) {
      standaloneLink.innerHTML = `${t('独立长文页', 'Full Article')} &rarr;`;
    }
    if (closeBtn) {
      closeBtn.setAttribute('aria-label', t('关闭论文详情弹窗', 'Close paper details modal'));
    }
  }

  function ensurePaperModalDom() {
    let modal = document.getElementById('paper-detail-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'paper-detail-modal';
      modal.className = 'paper-modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'paper-modal-title');
      document.body.appendChild(modal);
    }

    if (!modal.dataset.initialized) {
      modal.innerHTML = `
        <div class="paper-modal-dialog">
          <div class="paper-modal-topbar">
            <div class="modal-topbar-left">
              <span id="modal-venue-pill" class="topbar-venue-tag"></span>
              <div class="modal-pager-group">
                <button type="button" id="modal-prev-btn" class="modal-nav-btn">&lsaquo; 上一篇</button>
                <span id="modal-pos-label" class="modal-pos-label"></span>
                <button type="button" id="modal-next-btn" class="modal-nav-btn">下一篇 &rsaquo;</button>
              </div>
            </div>
            <div class="modal-topbar-right">
              <a id="modal-standalone-link" href="#" class="modal-standalone-btn">独立长文页 &rarr;</a>
              <button type="button" id="paper-modal-close-btn" class="modal-close-btn">&times;</button>
            </div>
          </div>
          <div id="paper-modal-body" class="paper-modal-body"></div>
        </div>
      `;
      modal.dataset.initialized = 'true';

      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closePaperModal();
        }
      });
      document.getElementById('paper-modal-close-btn').addEventListener('click', closePaperModal);
      document.getElementById('modal-prev-btn').addEventListener('click', () => stepPaperModal(-1));
      document.getElementById('modal-next-btn').addEventListener('click', () => stepPaperModal(1));
    }

    updateModalChromeLabels();
    bindGlobalOverlayKeys();
    return modal;
  }

  function renderPaperModalContent(paper, options) {
    const safeId = escapeHtml(paper.id);
    const figuresCount = (paper.figures || []).length;
    const total = currentModalPaperIds.length;
    const posIdx = currentModalPaperIds.indexOf(paper.id);

    const venuePill = document.getElementById('modal-venue-pill');
    const posLabel = document.getElementById('modal-pos-label');
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');
    const standaloneLink = document.getElementById('modal-standalone-link');
    const modalBody = document.getElementById('paper-modal-body');

    const prevScroll = options && options.preserveScroll && modalBody ? modalBody.scrollTop : 0;

    if (venuePill) venuePill.textContent = paper.venue_short || String(paper.year);
    if (posLabel) posLabel.textContent = total > 1 && posIdx !== -1 ? `${posIdx + 1} / ${total}` : '';
    if (prevBtn) prevBtn.disabled = total <= 1 || posIdx <= 0;
    if (nextBtn) nextBtn.disabled = total <= 1 || posIdx === -1 || posIdx >= total - 1;
    if (standaloneLink) standaloneLink.href = `paper.html?id=${encodeURIComponent(paper.id)}`;

    const badgesHtml = renderBadges(paper.badges, 'modal-badges', false);

    const actionLinks = [];
    if (isValidLink(paper.links?.pdf)) {
      actionLinks.push(`<a href="${escapeHtml(paper.links.pdf)}" target="_blank" rel="noopener noreferrer" class="action-chip">${t('论文 PDF', 'PDF Paper')}</a>`);
    }
    if (isValidLink(paper.links?.code)) {
      actionLinks.push(`<a href="${escapeHtml(paper.links.code)}" target="_blank" rel="noopener noreferrer" class="action-chip">${t('开源代码', 'Source Code')}</a>`);
    }
    if (isValidLink(paper.links?.project)) {
      actionLinks.push(`<a href="${escapeHtml(paper.links.project)}" target="_blank" rel="noopener noreferrer" class="action-chip">${escapeHtml(getProjectLinkLabel(paper.links.project, false))}</a>`);
    }
    if (paper.bibtex) {
      actionLinks.push(`<button type="button" class="action-chip" onclick="AcademicUI.copyBibtex('${safeId}')">${t('复制 BibTeX', 'Copy BibTeX')}</button>`);
    }

    const full = pick(paper, 'fullArticle', {}) || {};
    const equations = full.equations || paper.fullArticle?.equations || [];
    const tables = full.tables || paper.fullArticle?.tables || [];
    const hasFullSections = Boolean(
      full.background || full.methodology || full.resultsDiscussion || equations.length || tables.length
    );
    const fullSectionsHtml = hasFullSections
      ? `
        <section class="modal-section">
          <h3 class="modal-sec-heading"><span class="sec-num">§</span> ${t('研究动机、公式推导与量化实验结果', 'Motivation, Formulation &amp; Empirical Results')}</h3>
          <div class="modal-deepdive-stack">
            ${full.background ? `<div class="deepdive-card"><h4>${t('研究背景与动机', 'Motivation &amp; Background')}</h4>${renderParagraphs(full.background, 'deepdive-p')}</div>` : ''}
            ${(full.methodology || equations.length > 0) ? `<div class="deepdive-card"><h4>${t('核心方法设计与公式推导', 'Methodology &amp; Formulation')}</h4>${renderParagraphs(full.methodology, 'deepdive-p')}${renderEquationsList(equations)}</div>` : ''}
            ${(full.resultsDiscussion || tables.length > 0) ? `<div class="deepdive-card"><h4>${t('实验评测、量化表格与结论', 'Results &amp; Quantitative Tables')}</h4>${renderParagraphs(full.resultsDiscussion, 'deepdive-p')}${renderTablesList(tables)}</div>` : ''}
          </div>
        </section>
      `
      : '';

    const tldrText = pick(paper, 'tldr', '');
    const highlightsList = pick(paper, 'highlights', []);

    modalBody.innerHTML = `
      <header class="modal-paper-header">
        <h2 id="paper-modal-title" class="modal-paper-title">${escapeHtml(paper.title)}</h2>
        ${currentLang === 'zh' && paper.title_zh ? `<div class="modal-paper-subtitle">${escapeHtml(paper.title_zh)}</div>` : ''}
        <div class="modal-paper-authors">${formatAuthors(paper.authors)}</div>
        <div class="modal-paper-venue">${formatVenueFullWithYear(paper)}</div>
        ${badgesHtml}
        <div class="modal-paper-actions">${actionLinks.join('')}</div>
      </header>

      ${tldrText ? `<div class="article-tldr-box"><strong>TL;DR:</strong> ${escapeHtml(tldrText)}</div>` : ''}

      <section class="modal-section">
        <div class="article-abstract-wrap">
          ${renderAbstractBlock(paper, `modal-${safeId}`)}
        </div>
      </section>

      ${highlightsList && highlightsList.length > 0 ? `<section class="modal-section">${renderHighlightsBlock(highlightsList)}</section>` : ''}

      ${
        figuresCount > 0
          ? `
        <section class="modal-section">
          <h3 class="modal-sec-heading"><span class="sec-num">§</span> ${t(`论文配图与结果展示 (${figuresCount})`, `Architecture &amp; Empirical Figures (${figuresCount})`)}</h3>
          ${renderFiguresList(paper)}
        </section>
      `
          : ''
      }

      ${fullSectionsHtml}

      ${paper.bibtex ? `<section class="modal-section">${renderBibtexBlock(paper)}</section>` : ''}

      <div class="modal-bottom-bar">
        <a href="paper.html?id=${encodeURIComponent(paper.id)}" class="modal-standalone-link">${t('在独立页面中阅读与打印本文', 'Open Standalone Article &amp; Print')} &rarr;</a>
        <button type="button" class="reset-filter-btn" onclick="AcademicUI.closePaperModal()">${t('关闭窗口 (Esc)', 'Close (Esc)')}</button>
      </div>
    `;

    modalBody.scrollTop = prevScroll;
  }

  function openPaperModal(paperId, paperIdsList) {
    const data = window.ACADEMIC_DATA;
    const papers = (data && data.papers) || [];
    const paper = papers.find((p) => p.id === paperId);
    if (!paper) return;

    const modal = ensurePaperModalDom();
    const wasAlreadyOpen = modal.classList.contains('is-open');
    if (!wasAlreadyOpen) {
      lastFocusedBeforeModal = document.activeElement || null;
    }

    currentModalPaperId = paper.id;
    currentModalPaperIds =
      Array.isArray(paperIdsList) && paperIdsList.length > 0
        ? paperIdsList
        : papers.map((p) => p.id);

    renderPaperModalContent(paper);
    modal.classList.add('is-open');
    syncBodyScrollLock();

    const closeBtn = document.getElementById('paper-modal-close-btn');
    if (!wasAlreadyOpen && closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus();
    }
  }

  function stepPaperModal(delta) {
    if (!currentModalPaperIds || currentModalPaperIds.length <= 1) return;
    const idx = currentModalPaperIds.indexOf(currentModalPaperId);
    if (idx === -1) return;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= currentModalPaperIds.length) return;
    openPaperModal(currentModalPaperIds[nextIdx], currentModalPaperIds);
  }

  function closePaperModal() {
    const modal = document.getElementById('paper-detail-modal');
    if (modal) {
      modal.classList.remove('is-open');
      syncBodyScrollLock();
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
      }
      lastFocusedBeforeModal = null;
    }
  }

  /* ====================================================================
     共享内容区块组件 (Abstract / Highlights / Figures / BibTeX / ScrollSpy)
     ==================================================================== */
  function renderAbstractBlock(paper, scopeId) {
    const hasEn = Boolean(paper.abstract);
    const hasZh = Boolean(paper.abstract_zh);
    const idEn = `${scopeId}-abs-en`;
    const idZh = `${scopeId}-abs-zh`;

    if (!hasEn && !hasZh) {
      const pendingText = pick(
        paper,
        'pendingNote',
        t(
          '公开摘要暂未收录，将在会议论文集或预印本发布后补充。',
          'Public abstract is pending and will be added once the proceedings are released.'
        )
      );
      return `
        <div class="abstract-header">
          <strong>${t('论文状态与收录说明', 'Overview &amp; Status')}</strong>
        </div>
        <div class="drawer-abstract-text is-pending">${escapeHtml(pendingText)}</div>
      `;
    }

    const preferZh = hasZh && (currentLang === 'zh' || !hasEn);
    return `
      <div class="abstract-header">
        <strong>${t('摘要 (Abstract)', 'Abstract')}</strong>
        ${hasEn && hasZh ? `
          <div class="lang-switch" role="group" aria-label="${escapeHtml(t('摘要语言切换', 'Abstract language'))}">
            <button type="button" class="lang-btn${!preferZh ? ' is-active' : ''}" data-lang="en" onclick="AcademicUI.switchAbstract('${escapeHtml(scopeId)}', 'en', this)">EN</button>
            <span class="sep">/</span>
            <button type="button" class="lang-btn${preferZh ? ' is-active' : ''}" data-lang="zh" onclick="AcademicUI.switchAbstract('${escapeHtml(scopeId)}', 'zh', this)">中文</button>
          </div>
        ` : ''}
      </div>
      ${hasEn ? `<div id="${escapeHtml(idEn)}" class="drawer-abstract-text${preferZh ? ' is-hidden' : ''}">${escapeHtml(paper.abstract)}</div>` : ''}
      ${hasZh ? `<div id="${escapeHtml(idZh)}" class="drawer-abstract-text${!preferZh ? ' is-hidden' : ''}">${escapeHtml(paper.abstract_zh)}</div>` : ''}
    `;
  }

  function switchAbstract(scopeId, lang, btnEl) {
    const enEl = document.getElementById(`${scopeId}-abs-en`);
    const zhEl = document.getElementById(`${scopeId}-abs-zh`);
    if (!enEl || !zhEl) return;

    if (lang === 'zh') {
      enEl.classList.add('is-hidden');
      zhEl.classList.remove('is-hidden');
    } else {
      zhEl.classList.add('is-hidden');
      enEl.classList.remove('is-hidden');
    }

    if (btnEl && btnEl.parentElement) {
      btnEl.parentElement.querySelectorAll('.lang-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btnEl);
      });
    }
  }

  function renderHighlightsBlock(highlights) {
    const list = Array.isArray(highlights) ? highlights : pick(highlights, 'highlights', []);
    if (!list || list.length === 0) return '';
    return `
      <div class="drawer-highlights">
        <div class="drawer-subhead">${t('核心贡献', 'Key Contributions')}</div>
        <ul>
          ${list.map((h) => `<li>${formatMarkdownBold(h)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  function renderFiguresList(paper) {
    const figures = paper.figures || [];
    if (figures.length === 0) return '';
    const gridCls = figures.length > 1 ? 'figures-grid is-multi' : 'figures-grid';
    const itemsHtml = figures
      .map((fig, idx) => {
        const title = pick(fig, 'title', '') || '';
        const caption = pick(fig, 'caption', '') || '';
        const imgSrc = fig.image || fig.src || '';
        const spanFull = Boolean(fig.wide || (figures.length === 3 && idx === 0));
        const zoomHint = t(`点击高清放大 (${idx + 1}/${figures.length})`, `Click to zoom (${idx + 1}/${figures.length})`);
        const zoomAria = t(`放大查看 Figure ${idx + 1}: ${title}`, `Zoom Figure ${idx + 1}: ${title}`);
        return `
      <figure class="drawer-figure${spanFull ? ' is-lead-span' : ''}">
        <button type="button" class="figure-zoom-btn" onclick="AcademicUI.openPaperLightbox('${escapeHtml(paper.id)}', ${idx})" aria-label="${escapeHtml(zoomAria)}">
          <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" loading="lazy" />
          <span class="figure-zoom-hint">${escapeHtml(zoomHint)}</span>
        </button>
        <figcaption class="drawer-figure-caption">
          <strong>Figure ${idx + 1}.</strong> ${escapeHtml(title)}${title && caption ? ' — ' : ''}${escapeHtml(caption)}
        </figcaption>
      </figure>
    `;
      })
      .join('');
    return `<div class="${gridCls}">${itemsHtml}</div>`;
  }

  function renderParagraphs(textOrArray, cls) {
    if (!textOrArray) return '';
    const arr = Array.isArray(textOrArray) ? textOrArray : [textOrArray];
    const className = cls || 'paper-body-text';
    return arr
      .filter((p) => p !== null && p !== undefined && String(p).trim() !== '')
      .map((p) => `<p class="${className}">${formatMarkdownBold(p)}</p>`)
      .join('');
  }

  function renderEquationsList(equations) {
    const list = Array.isArray(equations) ? equations : [];
    if (list.length === 0) return '';
    const itemsHtml = list
      .map((eq) => {
        const title = pick(eq, 'title', '') || '';
        return `
          <div class="paper-equation-card">
            ${title ? `<div class="equation-title">${escapeHtml(title)}</div>` : ''}
            <div class="equation-row">
              <div class="equation-body">${eq.mathml || ''}</div>
              ${eq.num ? `<div class="equation-tag">${escapeHtml(eq.num)}</div>` : ''}
            </div>
          </div>
        `;
      })
      .join('');
    return `<div class="paper-equations-list">${itemsHtml}</div>`;
  }

  function renderTablesList(tables) {
    const list = Array.isArray(tables) ? tables : [];
    if (list.length === 0) return '';
    return `<div class="paper-tables-list">${list
      .map((tbl) => {
        const caption = pick(tbl, 'caption', '') || pick(tbl, 'title', '') || '';
        const note = pick(tbl, 'note', '') || '';
        const cols = pick(tbl, 'columns', []) || [];
        const leftAll = tbl.align === 'left';
        const colSpan = Math.max(cols.length, 1);
        const theadHtml =
          cols.length > 0
            ? `<thead><tr>${cols.map((c, ci) => `<th scope="col" class="${leftAll || ci === 0 ? 'col-left' : 'col-num'}">${escapeHtml(c)}</th>`).join('')}</tr></thead>`
            : '';
        const tbodyHtml = (tbl.rows || [])
          .map((row) => {
            if (row && row.isGroup) {
              return `<tr class="table-group-row"><td colspan="${colSpan}">${escapeHtml(row.label || '')}</td></tr>`;
            }
            const cls = row && row.isHighlight ? ' class="is-highlight-row"' : '';
            const cells = Array.isArray(row) ? row : (row && row.cells) || [];
            const cellsHtml = cells
              .map((cell, ci) => `<td class="${leftAll || ci === 0 ? 'col-left' : 'col-num'}">${formatMarkdownBold(cell)}</td>`)
              .join('');
            return `<tr${cls}>${cellsHtml}</tr>`;
          })
          .join('');
        return `
          <figure class="paper-table-card" id="${escapeHtml(tbl.id || '')}">
            ${caption ? `<figcaption class="paper-table-caption">${escapeHtml(caption)}</figcaption>` : ''}
            <div class="paper-table-scroll">
              <table class="academic-table${leftAll ? ' is-text-table' : ''}">
                ${theadHtml}
                <tbody>${tbodyHtml}</tbody>
              </table>
            </div>
            ${note ? `<div class="paper-equation-note">${escapeHtml(note)}</div>` : ''}
          </figure>
        `;
      })
      .join('')}</div>`;
  }

  function renderBibtexBlock(paper) {
    if (!paper.bibtex) return '';
    return `
      <div class="drawer-bibtex">
        <div class="bibtex-header">
          <span>BibTeX</span>
          <button type="button" onclick="AcademicUI.copyBibtex('${escapeHtml(paper.id)}')">${t('复制', 'Copy')}</button>
        </div>
        <pre><code>${escapeHtml(paper.bibtex)}</code></pre>
      </div>
    `;
  }

  function initScrollSpy(linkSelector) {
    if (activeScrollObserver) {
      activeScrollObserver.disconnect();
      activeScrollObserver = null;
    }
    if (activeScrollHandler && typeof window !== 'undefined' && window.removeEventListener) {
      window.removeEventListener('scroll', activeScrollHandler);
      activeScrollHandler = null;
    }
    if (typeof IntersectionObserver === 'undefined' || !document.querySelectorAll) return;
    const links = Array.from(document.querySelectorAll(linkSelector));
    if (links.length === 0) return;

    const pairs = links
      .map((link) => {
        const href = link.getAttribute('href') || '';
        const id = href.startsWith('#') ? href.slice(1) : '';
        const target = id ? document.getElementById(id) : null;
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (pairs.length === 0) return;

    const uniqueTargets = Array.from(new Set(pairs.map((p) => p.target)));
    const lastTarget = uniqueTargets[uniqueTargets.length - 1];

    const setActive = (activeId) => {
      links.forEach((l) => {
        const href = l.getAttribute('href');
        l.classList.toggle('is-active', href === `#${activeId}`);
      });
    };

    const syncActiveFromViewport = () => {
      const docEl = document.documentElement;
      if (lastTarget && docEl && window.innerHeight + window.scrollY >= docEl.scrollHeight - 4) {
        setActive(lastTarget.id);
        return true;
      }
      return false;
    };

    activeScrollObserver = new IntersectionObserver(
      (entries) => {
        if (syncActiveFromViewport()) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-84px 0px -65% 0px', threshold: 0 }
    );

    uniqueTargets.forEach((t) => activeScrollObserver.observe(t));

    if (typeof window !== 'undefined' && window.addEventListener) {
      activeScrollHandler = () => {
        if (syncActiveFromViewport()) return;
        let current = uniqueTargets[0];
        for (const t of uniqueTargets) {
          if (t.getBoundingClientRect().top <= 160) {
            current = t;
          }
        }
        if (current) setActive(current.id);
      };
      window.addEventListener('scroll', activeScrollHandler, { passive: true });
    }

    setActive(uniqueTargets[0].id);
  }

  syncHtmlLangAttr();

  return {
    getLang,
    setLang,
    onLangChange,
    t,
    pick,
    renderLangToggle,
    renderSectionBadge,
    escapeHtml,
    formatMarkdownBold,
    isValidLink,
    getProjectLinkLabel,
    formatVenueShortWithYear,
    formatVenueFullWithYear,
    renderBadges,
    formatAuthors,
    showToast,
    copyText,
    copyBibtex,
    openPaperModal,
    closePaperModal,
    openPaperLightbox,
    closeLightbox,
    renderAbstractBlock,
    switchAbstract,
    renderHighlightsBlock,
    renderFiguresList,
    renderParagraphs,
    renderEquationsList,
    renderTablesList,
    renderBibtexBlock,
    initScrollSpy
  };
})();
