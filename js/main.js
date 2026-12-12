/**
 * ====================================================================
 * 学术主页渲染与交互引擎 (Academic Homepage Main Engine)
 * ====================================================================
 */

(function () {
  const UI = window.AcademicUI;
  let currentCategory = 'all';
  let searchQuery = '';

  function renderPage() {
    const data = window.ACADEMIC_DATA;
    if (!data || !UI) {
      console.error('未能加载 ACADEMIC_DATA 或 AcademicUI');
      return;
    }

    renderShell(data);
    renderPublicationsArea();
    UI.initScrollSpy('.sidebar-toc a, .topbar-nav a');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderPage();
    handleHashReturn();
    if (UI && UI.onLangChange) {
      UI.onLangChange(renderPage);
    }
  });

  function renderShell(data) {
    const container = document.getElementById('academic-app-mount');
    if (!container) return;

    const { profile, news, education, awards, services, papers } = data;
    const isEn = UI.getLang() === 'en';
    const papersCount = (papers || []).length;

    const nameParts = (profile.name || '').split('/');
    const nameZh = profile.name_zh || nameParts[0].trim();
    const nameEn = profile.name_en || profile.pinyin || (nameParts[1] ? nameParts[1].trim() : nameZh);
    const primaryName = isEn ? nameEn : nameZh;
    const secondaryName = isEn ? (nameZh !== nameEn ? nameZh : '') : (nameEn !== nameZh ? nameEn : '');

    document.title = isEn
      ? `${nameEn} - Academic Homepage`
      : `${nameZh} (${nameEn}) - 学术主页 / Academic Homepage`;

    // 学术链接配置表，自动过滤空值或 "#"
    const linkSpecs = [
      { label: 'Google Scholar', url: profile.links?.scholar, external: true },
      { label: 'GitHub', url: profile.links?.github, external: true },
      { label: 'arXiv', url: profile.links?.arxiv, external: true },
      { label: 'SusCom Lab', url: profile.links?.lab, external: true },
      { label: 'ORCID', url: profile.links?.orcid, external: true },
      { label: 'X / Twitter', url: profile.links?.twitter, external: true },
      { label: isEn ? 'CV (PDF)' : '个人简历 (PDF)', url: profile.links?.cv, external: true },
      { label: UI.t('邮箱', 'Email'), url: profile.links?.email, external: false }
    ].filter((item) => UI.isValidLink(item.url));

    const linksHtml = linkSpecs
      .map((item) => {
        const attrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${UI.escapeHtml(item.url)}" class="scholar-link-chip"${attrs}>${UI.escapeHtml(item.label)}</a>`;
      })
      .join('');

    // 研究方向网格 (Research Interests Grid)
    const interests = UI.pick(profile, 'researchInterests', []) || [];
    const interestsHtml =
      interests.length > 0
        ? `
        <div class="interests-section">
          <div class="sub-block-label">${UI.t('研究方向 (Research Interests)', 'Research Interests:')}</div>
          <div class="interests-grid">
            ${interests
              .map((item, idx) => {
                const match = String(item).match(/^(.+?)\s*\((.+)\)$/);
                const mainLabel = match ? match[1].trim() : String(item);
                const subLabel = !isEn && match ? match[2].trim() : '';
                return `
                  <div class="interest-card">
                    <span class="interest-index">0${idx + 1}</span>
                    <div class="interest-body">
                      <div class="interest-title">${UI.escapeHtml(mainLabel)}</div>
                      ${subLabel ? `<div class="interest-sub">${UI.escapeHtml(subLabel)}</div>` : ''}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `
        : '';

    // 学术动态
    const newsHtml = (news || [])
      .map(
        (item) => `
      <li class="news-item">
        <span class="news-date">${UI.escapeHtml(item.date)}</span>
        <span class="news-text">${UI.pick(item, 'content', '')}</span>
      </li>
    `
      )
      .join('');

    // 教育经历
    const eduHtml = (education || [])
      .map((item) => {
        const deg = UI.pick(item, 'degree', '');
        const period = UI.pick(item, 'period', '');
        const school = UI.pick(item, 'school', '');
        const dept = UI.pick(item, 'department', '');
        const details = UI.pick(item, 'details', '');
        return `
      <div class="clean-item-row edu-card">
        <div class="item-head">
          <strong>${UI.escapeHtml(deg)}</strong>
          ${period ? `<span class="period">${UI.escapeHtml(period)}</span>` : ''}
        </div>
        <div class="sub">${UI.escapeHtml(school)}${dept ? ` · ${UI.escapeHtml(dept)}` : ''}</div>
        ${details ? `<div class="sub muted">${UI.escapeHtml(details)}</div>` : ''}
      </div>
    `;
      })
      .join('');

    const hasAwards = (awards || []).length > 0;
    const hasServices = (services || []).length > 0;
    const hasRightBgCol = hasAwards || hasServices;

    const bgNavLabel = hasAwards
      ? UI.t('教育、经历与荣誉', 'Education &amp; Honors')
      : hasServices
        ? UI.t('教育、经历与服务', 'Education &amp; Service')
        : UI.t('教育与研究经历', 'Education &amp; Experience');
    const bgSecTitle =
      hasAwards && hasServices
        ? UI.t('教育、研究经历、荣誉与学术服务', 'Education, Experience, Honors &amp; Service')
        : hasAwards
          ? UI.t('教育、研究经历与荣誉奖项', 'Education, Experience &amp; Honors')
          : hasServices
            ? UI.t('教育、研究经历与学术服务', 'Education, Experience &amp; Service')
            : UI.t('教育与研究经历 (Education &amp; Experience)', 'Education &amp; Experience');

    const initials = (nameEn || primaryName || 'A')
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const bioList = UI.pick(profile, 'bio', []) || [];
    const roleText = UI.pick(profile, 'title', '');
    const univText = UI.pick(profile, 'university', '');
    const deptText = UI.pick(profile, 'department', '');
    const instText = UI.pick(profile, 'institution', '');
    const locText = UI.pick(profile, 'location', '');

    container.innerHTML = `
      <div class="scholar-canvas-wrap">
        <header class="site-topbar">
          <div class="topbar-inner">
            <a href="#about" class="topbar-brand">
              <span class="brand-monogram" aria-hidden="true">${UI.escapeHtml(initials)}</span>
              <span class="brand-text">${UI.escapeHtml(primaryName)}${secondaryName ? ` <span class="brand-sub">/ ${UI.escapeHtml(secondaryName)}</span>` : ''}</span>
            </a>

            <nav class="topbar-nav" aria-label="${UI.escapeHtml(UI.t('主导航', 'Primary navigation'))}">
              <a href="#about">${UI.t('个人简介', 'Overview')}</a>
              <a href="#news">${UI.t('学术动态', 'News')}</a>
              <a href="#publications">${UI.t(`学术论文 (${papersCount})`, `Publications (${papersCount})`)}</a>
              <a href="#background">${bgNavLabel}</a>
            </nav>

            <div class="topbar-actions">
              ${UI.renderLangToggle()}
            </div>
          </div>
        </header>

        <!-- 自适应宽屏双栏工作区 -->
        <div class="page-layout">
          <aside class="scholar-sidebar" aria-label="${UI.escapeHtml(UI.t('学者个人信息', 'Scholar profile'))}">
            <div class="sidebar-card">
              <div class="sidebar-identity">
                <div class="avatar-frame">
                  <img src="${UI.escapeHtml(profile.avatar)}" alt="${UI.escapeHtml(primaryName)}" />
                </div>

                <div class="sidebar-meta">
                  <h1 class="scholar-name">${UI.escapeHtml(primaryName)}</h1>
                  ${secondaryName ? `<div class="scholar-name-en">${UI.escapeHtml(secondaryName)}</div>` : ''}
                  <div class="scholar-role">${UI.escapeHtml(roleText)}</div>

                  <div class="scholar-affiliation">
                    ${univText ? `<div class="affil-univ">${UI.escapeHtml(univText)}</div>` : ''}
                    ${deptText ? `<div class="affil-line">${UI.escapeHtml(deptText)}</div>` : ''}
                    ${instText ? `<div class="affil-line">${UI.escapeHtml(instText)}</div>` : ''}
                    ${locText ? `<div class="scholar-location">${UI.escapeHtml(locText)}</div>` : ''}
                  </div>

                  ${profile.email ? `
                    <div class="sidebar-email-row">
                      <button type="button" class="email-copy-pill" id="copy-email-side-btn" title="${UI.escapeHtml(UI.t('点击复制邮箱地址', 'Copy email address'))}">
                        <span class="email-addr">${UI.escapeHtml(profile.email)}</span>
                        <span class="email-copy-tag">${UI.t('复制', 'Copy')}</span>
                      </button>
                    </div>
                  ` : ''}

                  <nav class="scholar-links-grid" aria-label="${UI.escapeHtml(UI.t('学术与联系方式', 'Academic & contact links'))}">
                    ${linksHtml}
                  </nav>
                </div>
              </div>

              <nav class="sidebar-toc" aria-label="${UI.escapeHtml(UI.t('目录索引', 'On this page'))}">
                <div class="toc-label">${UI.t('页面目录 (ON THIS PAGE)', 'ON THIS PAGE')}</div>
                <a href="#about"><span class="toc-num">01</span> ${UI.t('个人简介与方向', 'Biography &amp; Focus')}</a>
                <a href="#news"><span class="toc-num">02</span> ${UI.t('学术动态', 'News &amp; Milestones')}</a>
                <a href="#publications"><span class="toc-num">03</span> ${UI.t(`学术论文 (${papersCount})`, `Publications (${papersCount})`)}</a>
                <a href="#background"><span class="toc-num">04</span> ${bgNavLabel}</a>
              </nav>
            </div>
          </aside>

          <div class="scholar-main">
            <section id="about" class="scholar-section" aria-labelledby="sec-about">
              <h2 id="sec-about" class="section-heading">
                ${UI.renderSectionBadge('01', 'about')}
                <span>${UI.t('个人简介与研究方向 (Biography &amp; Research Focus)', 'Biography &amp; Research Focus')}</span>
              </h2>

              <div class="scholar-bio">
                ${bioList.map((p) => `<p>${UI.formatMarkdownBold(p)}</p>`).join('')}
              </div>

              ${interestsHtml}
            </section>

            <section id="news" class="scholar-section" aria-labelledby="sec-news">
              <h2 id="sec-news" class="section-heading">
                ${UI.renderSectionBadge('02', 'news')}
                <span>${UI.t('学术动态 (News &amp; Milestones)', 'News &amp; Milestones')}</span>
              </h2>
              <ul class="news-list">
                ${newsHtml}
              </ul>
            </section>

            <section id="publications" class="scholar-section" aria-labelledby="sec-pubs">
              <div class="pub-header-bar">
                <h2 id="sec-pubs" class="section-heading pub-heading">
                  ${UI.renderSectionBadge('03', 'papers')}
                  <span>${UI.t('学术论文 (Selected Publications)', 'Selected Publications')}</span>
                </h2>
                <div class="pub-controls">
                  <div id="filter-tabs-mount" class="filter-tabs" role="tablist" aria-label="${UI.escapeHtml(UI.t('论文类别筛选', 'Filter publications by category'))}"></div>
                  <div class="pub-actions-right">
                    <span id="pub-count-label" class="pub-count-label"></span>
                    <input
                      type="search"
                      id="pub-search-input"
                      class="pub-search-input"
                      placeholder="${UI.escapeHtml(UI.t('检索标题 / 作者 / 会议...', 'Search title / author / venue...'))}"
                      aria-label="${UI.escapeHtml(UI.t('检索学术论文', 'Search publications'))}"
                    />
                  </div>
                </div>
              </div>

              <div id="publications-list-mount"></div>
            </section>

            <section id="background" class="scholar-section" aria-labelledby="sec-bg">
              <h2 id="sec-bg" class="section-heading">
                ${UI.renderSectionBadge('04', 'education')}
                <span>${bgSecTitle}</span>
              </h2>

              <div class="two-col-section${hasRightBgCol ? '' : ' is-single'}">
                <div>
                  ${hasRightBgCol ? `<div class="sub-block-title">${UI.t('教育与研究经历 (Education &amp; Experience)', 'Education &amp; Experience')}</div>` : ''}
                  ${eduHtml}
                </div>
                ${hasRightBgCol ? `
                  <div>
                    ${hasAwards ? `
                      <div class="awards-block">
                        <div class="sub-block-title">${UI.t('荣誉奖项 (Selected Honors)', 'Selected Honors')}</div>
                        ${(awards || [])
                          .map(
                            (a) => `
                          <div class="clean-item-row compact">
                            <span class="award-year">${UI.escapeHtml(a.year)}</span>
                            <span>${UI.escapeHtml(UI.pick(a, 'name', ''))}</span>
                          </div>
                        `
                          )
                          .join('')}
                      </div>
                    ` : ''}
                    ${hasServices ? `
                      <div class="services-block">
                        <div class="sub-block-title">${UI.t('学术服务 (Academic Services)', 'Academic Services')}</div>
                        ${(services || [])
                          .map(
                            (s) => `
                          <div class="service-row">
                            <strong>${UI.escapeHtml(UI.pick(s, 'role', ''))}:</strong> ${UI.escapeHtml(UI.pick(s, 'venues', ''))}
                          </div>
                        `
                          )
                          .join('')}
                      </div>
                    ` : ''}
                  </div>
                ` : ''}
              </div>
            </section>

            <footer class="academic-footer">
              <span>${UI.escapeHtml(isEn ? nameEn : `${nameZh} (${nameEn})`)} · ${UI.escapeHtml(univText || 'Academic Homepage')}</span>
            </footer>
          </div>
        </div>
      </div>
    `;

    // 绑定复制邮箱事件
    if (profile.email) {
      const copyToast = UI.t('邮箱已复制到剪贴板', 'Email copied to clipboard');
      const sideEmailBtn = document.getElementById('copy-email-side-btn');
      if (sideEmailBtn) {
        sideEmailBtn.addEventListener('click', () => UI.copyText(profile.email, copyToast));
      }
    }

    // 绑定搜索框事件并恢复输入值
    const searchInput = document.getElementById('pub-search-input');
    if (searchInput) {
      searchInput.value = searchQuery;
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderPublicationsArea();
      });
    }
  }

  function getFilteredPapers() {
    const papers = (window.ACADEMIC_DATA && window.ACADEMIC_DATA.papers) || [];
    return papers.filter((p) => {
      if (currentCategory !== 'all' && p.category !== currentCategory) return false;
      if (!searchQuery) return true;

      const haystack = [
        p.title,
        p.title_zh,
        p.venue,
        p.venue_short,
        String(p.year),
        p.tldr,
        p.tldr_en,
        ...(p.badges || []),
        ...(p.authors || []).map((a) => a.name)
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(searchQuery);
    });
  }

  function renderPublicationsArea() {
    const data = window.ACADEMIC_DATA;
    const papers = data.papers || [];
    const tabsMount = document.getElementById('filter-tabs-mount');
    const listMount = document.getElementById('publications-list-mount');
    const countLabel = document.getElementById('pub-count-label');
    if (!tabsMount || !listMount) return;

    // 1. 按真实存在的论文类别动态构建筛选标签
    const categoryMeta = [
      { key: 'all', label: UI.t('全部', 'All') },
      { key: 'conference', label: UI.t('会议论文', 'Conferences') },
      { key: 'journal', label: UI.t('期刊论文', 'Journals') },
      { key: 'preprint', label: UI.t('预印本', 'Preprints') }
    ];

    const availableTabs = categoryMeta.filter((c) => {
      if (c.key === 'all') return true;
      return papers.some((p) => p.category === c.key);
    });

    tabsMount.innerHTML = availableTabs
      .map((tab) => {
        const count =
          tab.key === 'all'
            ? papers.length
            : papers.filter((p) => p.category === tab.key).length;
        const activeCls = currentCategory === tab.key ? 'active' : '';
        return `<button type="button" role="tab" aria-selected="${currentCategory === tab.key}" class="filter-btn ${activeCls}" onclick="window.setPubFilter('${tab.key}')">${tab.label} (${count})</button>`;
      })
      .join('');

    // 2. 过滤论文
    const filtered = getFilteredPapers();
    if (countLabel) {
      countLabel.textContent = UI.t(
        `显示 ${filtered.length} / ${papers.length}`,
        `Showing ${filtered.length} / ${papers.length}`
      );
    }

    // 3. 空状态提示
    if (filtered.length === 0) {
      listMount.innerHTML = `
        <div class="pub-empty-state">
          <p>${UI.t('未找到匹配的论文。', 'No matching publications found.')}</p>
          <button type="button" class="reset-filter-btn" onclick="window.resetPubFilters()">${UI.t('重置筛选条件', 'Reset Filters')}</button>
        </div>
      `;
      return;
    }

    // 4. 渲染论文行（点击打开居中详情弹窗）
    listMount.innerHTML = filtered.map((paper) => renderPaperRow(paper)).join('');
  }

  function renderPaperRow(paper) {
    const safeId = UI.escapeHtml(paper.id);
    const isEn = UI.getLang() === 'en';
    const figuresCount = (paper.figures || []).length;
    const hasVenueLogo = UI.isValidLink(paper.venueLogo);

    const badgesHtml = UI.renderBadges(paper.badges, 'paper-badges', true);

    const actionItems = [];
    if (UI.isValidLink(paper.links?.pdf)) {
      actionItems.push(`<a href="${UI.escapeHtml(paper.links.pdf)}" target="_blank" rel="noopener noreferrer" class="action-chip">PDF</a>`);
    }
    if (UI.isValidLink(paper.links?.code)) {
      actionItems.push(`<a href="${UI.escapeHtml(paper.links.code)}" target="_blank" rel="noopener noreferrer" class="action-chip">Code</a>`);
    }
    if (UI.isValidLink(paper.links?.project)) {
      actionItems.push(`<a href="${UI.escapeHtml(paper.links.project)}" target="_blank" rel="noopener noreferrer" class="action-chip">${UI.escapeHtml(UI.getProjectLinkLabel(paper.links.project, true))}</a>`);
    }
    if (paper.bibtex) {
      actionItems.push(`<button type="button" class="action-chip" onclick="AcademicUI.copyBibtex('${safeId}')">BibTeX</button>`);
    }
    const detailBtnLabel =
      figuresCount > 0
        ? UI.t(`详情与配图 (${figuresCount})`, `Details & Figures (${figuresCount})`)
        : UI.t('论文详情', 'Details');
    actionItems.push(
      `<button type="button" onclick="window.openPaperModal('${safeId}')" class="action-chip is-accent">${detailBtnLabel}</button>`
    );
    actionItems.push(
      `<a href="paper.html?id=${encodeURIComponent(paper.id)}" class="action-chip is-article">${UI.t('独立长文', 'Article')} &rarr;</a>`
    );

    const primaryBadge = paper.badges && paper.badges[0] ? paper.badges[0] : '';
    const isHonorBadge = /oral|spotlight|best|award|vision/i.test(primaryBadge);
    const shortTag = paper.venue_short || String(paper.year || '');
    const thumbInnerHtml = `
      <div class="paper-thumb-cover" aria-hidden="true">
        <div class="cover-brand-row">
          ${
            hasVenueLogo
              ? `<img src="${UI.escapeHtml(paper.venueLogo)}" alt="${UI.escapeHtml(paper.venueLogoAlt || shortTag)}" class="cover-venue-logo" loading="lazy" />`
              : `<span class="cover-venue">${UI.escapeHtml(shortTag)}</span>`
          }
          <span class="cover-venue-tag">${UI.escapeHtml(shortTag)}</span>
        </div>
        <span class="cover-title">${UI.escapeHtml(paper.title)}</span>
        <div class="cover-meta-row">
          ${primaryBadge ? `<span class="cover-track${isHonorBadge ? ' is-honor' : ''}">${UI.escapeHtml(primaryBadge)}</span>` : ''}
        </div>
      </div>
    `;

    const thumbBadge =
      figuresCount > 0
        ? UI.t(`${figuresCount} 图 · 查看`, `${figuresCount} Figs · View`)
        : UI.t('详情 · 引用', 'Details · Cite');
    const tldrText = UI.pick(paper, 'tldr', '');

    return `
      <article class="paper-item" id="paper-${safeId}">
        <button type="button" class="paper-thumb-btn" onclick="window.openPaperModal('${safeId}')" title="${UI.escapeHtml(UI.t('点击弹窗查看论文详情与引用', 'Open paper details & citation'))}">
          ${thumbInnerHtml}
          <span class="paper-thumb-badge">${UI.escapeHtml(thumbBadge)}</span>
        </button>

        <div class="paper-content">
          <h3 class="paper-title-wrap">
            <button type="button" class="paper-title-btn" onclick="window.openPaperModal('${safeId}')">
              ${UI.escapeHtml(paper.title)}
            </button>
          </h3>
          ${!isEn && paper.title_zh ? `<div class="paper-title-zh">${UI.escapeHtml(paper.title_zh)}</div>` : ''}

          <div class="paper-authors">${UI.formatAuthors(paper.authors)}</div>

          <div class="paper-venue-line">
            ${UI.formatVenueShortWithYear(paper)}${badgesHtml}
          </div>

          <div class="paper-links-bar">
            ${actionItems.join('')}
          </div>

          ${tldrText ? `<p class="paper-tldr"><strong>TL;DR:</strong> ${UI.escapeHtml(tldrText)}</p>` : ''}
        </div>
      </article>
    `;
  }

  function handleHashReturn() {
    const hash = window.location.hash;
    if (!hash || !hash.startsWith('#paper-')) return;

    const target = document.getElementById(hash.slice(1));
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('is-returned-highlight');
        setTimeout(() => target.classList.remove('is-returned-highlight'), 1800);
      }, 60);
    }
  }

  window.openPaperModal = function (paperId) {
    const filteredIds = getFilteredPapers().map((p) => p.id);
    UI.openPaperModal(paperId, filteredIds);
  };

  window.setPubFilter = function (cat) {
    currentCategory = cat;
    renderPublicationsArea();
  };

  window.resetPubFilters = function () {
    currentCategory = 'all';
    searchQuery = '';
    const input = document.getElementById('pub-search-input');
    if (input) input.value = '';
    renderPublicationsArea();
  };
})();
