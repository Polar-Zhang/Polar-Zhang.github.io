/**
 * ====================================================================
 * 独立论文长文解读页引擎 (Dedicated Paper Article Engine)
 * ====================================================================
 */

(function () {
  const UI = window.AcademicUI;

  function renderArticlePage() {
    const data = window.ACADEMIC_DATA;
    const mount = document.getElementById('full-paper-mount');
    const backLink = document.getElementById('back-home-link');
    const topActions = document.getElementById('paper-topbar-actions');
    if (!mount || !data || !UI) return;

    const isEn = UI.getLang() === 'en';
    const params = new URLSearchParams(window.location.search);
    const paperId = params.get('id');
    const papers = data.papers || [];

    if (backLink) {
      backLink.innerHTML = `&larr; ${UI.t('返回个人学术主页', 'Back to Homepage')}`;
    }

    if (!paperId) {
      if (topActions) topActions.innerHTML = UI.renderLangToggle();
      renderNotFound(mount, UI.t('未指定论文 ID。', 'No paper ID specified.'), papers);
      return;
    }

    const index = papers.findIndex((p) => p.id === paperId);
    if (index === -1) {
      if (topActions) topActions.innerHTML = UI.renderLangToggle();
      renderNotFound(
        mount,
        UI.t(`未找到 ID 为 "${paperId}" 的论文。`, `Paper "${paperId}" was not found.`),
        papers
      );
      return;
    }

    const paper = papers[index];
    const prevPaper = index > 0 ? papers[index - 1] : null;
    const nextPaper = index < papers.length - 1 ? papers[index + 1] : null;

    if (backLink) {
      backLink.href = `index.html#paper-${encodeURIComponent(paper.id)}`;
    }

    if (topActions) {
      topActions.innerHTML = `
        <span class="topbar-venue-tag">${UI.escapeHtml(paper.venue_short || String(paper.year))}</span>
        ${UI.renderLangToggle()}
        ${paper.bibtex ? `<button type="button" class="topbar-btn" onclick="AcademicUI.copyBibtex('${UI.escapeHtml(paper.id)}')">${UI.t('复制 BibTeX', 'Copy BibTeX')}</button>` : ''}
      `;
    }

    const ownerName = isEn
      ? data.profile?.name_en || data.profile?.pinyin || data.profile?.name || 'Academic Article'
      : data.profile?.name_zh || data.profile?.name || '学术长文解读';
    document.title = `${paper.title} | ${ownerName}`;

    const tldrText = UI.pick(paper, 'tldr', '');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && tldrText) {
      metaDesc.setAttribute('content', tldrText);
    }

    const badgesHtml = UI.renderBadges(paper.badges, 'article-badges', false);

    const actionLinks = [];
    if (UI.isValidLink(paper.links?.pdf)) {
      actionLinks.push(`<a href="${UI.escapeHtml(paper.links.pdf)}" target="_blank" rel="noopener noreferrer" class="action-chip">${UI.t('论文 PDF', 'PDF Paper')}</a>`);
    }
    if (UI.isValidLink(paper.links?.code)) {
      actionLinks.push(`<a href="${UI.escapeHtml(paper.links.code)}" target="_blank" rel="noopener noreferrer" class="action-chip">${UI.t('开源代码', 'Source Code')}</a>`);
    }
    if (UI.isValidLink(paper.links?.project)) {
      actionLinks.push(`<a href="${UI.escapeHtml(paper.links.project)}" target="_blank" rel="noopener noreferrer" class="action-chip">${UI.escapeHtml(UI.getProjectLinkLabel(paper.links.project, false))}</a>`);
    }
    if (paper.bibtex) {
      actionLinks.push(`<button type="button" class="action-chip" onclick="AcademicUI.copyBibtex('${UI.escapeHtml(paper.id)}')">${UI.t('复制 BibTeX', 'Copy BibTeX')}</button>`);
    }

    const figuresCount = (paper.figures || []).length;
    const hasAbstract = Boolean(paper.abstract || paper.abstract_zh);
    const highlightsList = UI.pick(paper, 'highlights', []) || [];
    const full = UI.pick(paper, 'fullArticle', {}) || {};
    const equations = full.equations || paper.fullArticle?.equations || [];
    const tables = full.tables || paper.fullArticle?.tables || [];

    // 侧边栏文章大纲条目（仅展示实际存在的章节）
    const tocItems = [
      {
        id: 'art-abs',
        num: '01',
        label: hasAbstract ? UI.t('论文摘要', 'Abstract') : UI.t('论文状态与概述', 'Overview & Status')
      }
    ];
    if (highlightsList.length > 0) {
      tocItems.push({ id: 'art-contrib', num: '02', label: UI.t('核心贡献', 'Key Contributions') });
    }
    if (figuresCount > 0) {
      tocItems.push({
        id: 'art-figs',
        num: '03',
        label: UI.t(`论文配图 (${figuresCount})`, `Figures (${figuresCount})`)
      });
    }
    if (full.background) {
      tocItems.push({ id: 'art-bg', num: '04', label: UI.t('研究背景与动机', 'Motivation') });
    }
    if (full.methodology || equations.length > 0) {
      tocItems.push({
        id: 'art-method',
        num: '05',
        label: UI.t(equations.length > 0 ? '方法设计与公式' : '方法设计', equations.length > 0 ? 'Method & Equations' : 'Methodology')
      });
    }
    if (full.resultsDiscussion || tables.length > 0) {
      tocItems.push({
        id: 'art-results',
        num: '06',
        label: UI.t(tables.length > 0 ? `实验结果与表格 (${tables.length})` : '实验与分析', tables.length > 0 ? `Results & Tables (${tables.length})` : 'Results')
      });
    }
    if (paper.bibtex) {
      tocItems.push({ id: 'art-bib', num: '07', label: UI.t('BibTeX 引用', 'BibTeX Citation') });
    }

    const tocHtml = tocItems
      .map((item) => `<a href="#${item.id}"><span class="toc-num">${UI.escapeHtml(item.num)}</span> ${UI.escapeHtml(item.label)}</a>`)
      .join('');

    const eyebrowVenue = paper.venue_short || String(paper.year || '');
    const eyebrow = paper.year && !eyebrowVenue.includes(String(paper.year))
      ? `${eyebrowVenue} · ${paper.year}`
      : eyebrowVenue;

    mount.innerHTML = `
      <div class="article-layout">
        <!-- 左侧吸顶文章目录与论文元信息 -->
        <aside class="article-toc-aside" aria-label="${UI.escapeHtml(UI.t('文章目录与信息', 'Article contents and metadata'))}">
          <div class="sidebar-card">
            <div class="article-meta-box">
              <div class="toc-label">${UI.t('发表信息 (PUBLICATION)', 'PUBLICATION')}</div>
              <div class="meta-venue-short">${UI.escapeHtml(paper.venue_short || String(paper.year))}</div>
              <div class="meta-venue-full">${UI.escapeHtml(paper.venue)}</div>
              ${badgesHtml}
            </div>

            <nav class="article-toc-list sidebar-toc" aria-label="${UI.escapeHtml(UI.t('章节大纲', 'Section outline'))}">
              <div class="toc-label">${UI.t('文章目录 (CONTENTS)', 'ARTICLE CONTENTS')}</div>
              ${tocHtml}
            </nav>
          </div>
        </aside>

        <!-- 右侧独立学术长文正本 -->
        <article class="full-article">
          <header class="full-article-header">
            <div class="article-eyebrow">${UI.escapeHtml(eyebrow)}</div>
            <h1 class="full-article-title">${UI.escapeHtml(paper.title)}</h1>
            ${!isEn && paper.title_zh ? `<div class="full-article-subtitle">${UI.escapeHtml(paper.title_zh)}</div>` : ''}
            <div class="full-article-authors">${UI.formatAuthors(paper.authors)}</div>
            <div class="full-article-venue">${UI.formatVenueFullWithYear(paper)}</div>

            <div class="full-article-actions">
              ${actionLinks.join('')}
            </div>
          </header>

          <hr class="clean-divider compact-divider" />

          ${tldrText ? `
            <div class="article-tldr-box">
              <strong>TL;DR:</strong> ${UI.escapeHtml(tldrText)}
            </div>
          ` : ''}

          <section aria-labelledby="art-abs">
            <h2 id="art-abs" class="section-heading paper-section-head">
              ${UI.renderSectionBadge('01', 'abstract')}
              <span>${hasAbstract ? UI.t('论文摘要 (Abstract)', 'Abstract') : UI.t('论文状态与收录说明', 'Overview &amp; Status')}</span>
            </h2>
            <div class="article-abstract-wrap">
              ${UI.renderAbstractBlock(paper, 'article')}
            </div>
          </section>

          ${highlightsList.length > 0 ? `
            <section aria-labelledby="art-contrib">
              <h2 id="art-contrib" class="section-heading paper-section-head">
                ${UI.renderSectionBadge('02', 'highlights')}
                <span>${UI.t('核心贡献 (Key Contributions)', 'Key Contributions')}</span>
              </h2>
              <ul class="article-contrib-list">
                ${highlightsList.map((h) => `<li>${UI.formatMarkdownBold(h)}</li>`).join('')}
              </ul>
            </section>
          ` : ''}

          ${figuresCount > 0 ? `
            <section aria-labelledby="art-figs">
              <h2 id="art-figs" class="section-heading paper-section-head">
                ${UI.renderSectionBadge('03', 'figures')}
                <span>${UI.t(`论文配图与结果展示 (${figuresCount})`, `Architecture &amp; Empirical Figures (${figuresCount})`)}</span>
              </h2>
              <div class="article-figures-wrap">
                ${UI.renderFiguresList(paper)}
              </div>
            </section>
          ` : ''}

          ${full.background ? `
            <section aria-labelledby="art-bg">
              <h2 id="art-bg" class="section-heading paper-section-head">
                ${UI.renderSectionBadge('04', 'background')}
                <span>${UI.t('研究背景与动机', 'Motivation &amp; Background')}</span>
              </h2>
              ${UI.renderParagraphs(full.background)}
            </section>
          ` : ''}

          ${(full.methodology || equations.length > 0) ? `
            <section aria-labelledby="art-method">
              <h2 id="art-method" class="section-heading paper-section-head">
                ${UI.renderSectionBadge('05', 'method')}
                <span>${UI.t(equations.length > 0 ? '核心方法设计与公式推导' : '核心方法设计', equations.length > 0 ? 'Methodology &amp; Key Equations' : 'Methodology &amp; Formulation')}</span>
              </h2>
              ${UI.renderParagraphs(full.methodology)}
              ${UI.renderEquationsList(equations)}
            </section>
          ` : ''}

          ${(full.resultsDiscussion || tables.length > 0) ? `
            <section aria-labelledby="art-results">
              <h2 id="art-results" class="section-heading paper-section-head">
                ${UI.renderSectionBadge('06', 'results')}
                <span>${UI.t(tables.length > 0 ? '实验评测、量化表格与结论分析' : '实验评测与结论分析', tables.length > 0 ? 'Results, Quantitative Tables &amp; Analysis' : 'Results &amp; Quantitative Benchmarks')}</span>
              </h2>
              ${UI.renderParagraphs(full.resultsDiscussion)}
              ${UI.renderTablesList(tables)}
            </section>
          ` : ''}

          ${paper.bibtex ? `
            <section aria-labelledby="art-bib">
              <h2 id="art-bib" class="section-heading paper-section-head">
                ${UI.renderSectionBadge('07', 'bibtex')}
                <span>${UI.t('BibTeX 引用格式', 'BibTeX Citation')}</span>
              </h2>
              ${UI.renderBibtexBlock(paper)}
            </section>
          ` : ''}

          <hr class="clean-divider" />

          <!-- 上一篇 / 下一篇快捷切换 -->
          <nav class="article-pager" aria-label="${UI.escapeHtml(UI.t('论文切换', 'Article navigation'))}">
            <div class="pager-slot">
              ${prevPaper ? `<a href="paper.html?id=${encodeURIComponent(prevPaper.id)}" class="pager-link">&larr; ${UI.t('上一篇：', 'Prev: ')}${UI.escapeHtml(prevPaper.venue_short || prevPaper.title)}</a>` : ''}
            </div>
            <div class="pager-slot pager-right">
              ${nextPaper ? `<a href="paper.html?id=${encodeURIComponent(nextPaper.id)}" class="pager-link">${UI.t('下一篇：', 'Next: ')}${UI.escapeHtml(nextPaper.venue_short || nextPaper.title)} &rarr;</a>` : ''}
            </div>
          </nav>

          <footer class="academic-footer">
            <a href="index.html#paper-${encodeURIComponent(paper.id)}" class="footer-back-link">&larr; ${UI.t('返回个人学术主页', 'Back to Homepage')}</a>
          </footer>
        </article>
      </div>
    `;

    UI.initScrollSpy('.article-toc-list a');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderArticlePage();
    if (UI && UI.onLangChange) {
      UI.onLangChange(renderArticlePage);
    }
  });

  function renderNotFound(mount, msg, papers) {
    const fallbackList = (papers || [])
      .map(
        (p) => `
      <li>
        <a href="paper.html?id=${encodeURIComponent(p.id)}">${UI.escapeHtml(p.title)}</a>
        <span class="period">(${UI.escapeHtml(p.venue_short || String(p.year))})</span>
      </li>
    `
      )
      .join('');

    mount.innerHTML = `
      <div class="article-not-found">
        <h1>${UI.t('未找到指定论文', 'Publication Not Found')}</h1>
        <p>${UI.escapeHtml(msg)}</p>
        ${fallbackList ? `<div class="not-found-list"><strong>${UI.t('已收录论文：', 'Available Publications:')}</strong><ul>${fallbackList}</ul></div>` : ''}
        <a href="index.html" class="back-home-link">&larr; ${UI.t('返回个人学术主页', 'Back to Homepage')}</a>
      </div>
    `;
  }
})();
