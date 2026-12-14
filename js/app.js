(function () {
  const STORAGE_KEY = 'ncc_cancer_tx_review_v1';
  const modules = window.COURSE_MODULES || [];
  const glossary = window.GLOSSARY_TERMS || [];
  const glossaryMap = new Map(glossary.map(g => [g.term.toLowerCase(), g]));

  const defaultState = {
    theme: 'light',
    reviewed: [],
    masteredCards: [],
    route: 'overview'
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // DOM refs
  const navList = document.getElementById('nav-list');
  const mainContent = document.getElementById('main-content');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const searchInput = document.getElementById('global-search');
  const searchResults = document.getElementById('search-results');
  const popover = document.getElementById('term-popover');

  // Theme
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('icon-sun').classList.toggle('hidden', theme !== 'dark');
    document.getElementById('icon-moon').classList.toggle('hidden', theme === 'dark');
    saveState();
  }

  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('print-btn').addEventListener('click', () => window.print());

  // Mobile sidebar
  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }
  document.getElementById('sidebar-toggle').addEventListener('click', () => {
    sidebar.classList.add('open');
    backdrop.classList.add('open');
  });
  document.getElementById('sidebar-close').addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);

  // Quick topbar routes
  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-route'));
    });
  });

  // Progress bar
  function updateProgressUI() {
    const totalMods = modules.length;
    const doneMods = state.reviewed.length;
    const totalCards = modules.reduce((acc, m) => acc + (m.flashcards?.length || 0), 0);
    const doneCards = state.masteredCards.length;
    const pct = totalMods ? Math.round(((doneMods + doneCards * 0.25) / (totalMods + totalCards * 0.25)) * 100) : 0;

    document.getElementById('progress-pct').textContent = `${Math.min(100, pct)}%`;
    document.getElementById('progress-fill').style.width = `${Math.min(100, pct)}%`;
    document.getElementById('stat-modules').textContent = `${doneMods}/${totalMods} Modules`;
    document.getElementById('stat-cards').textContent = `${doneCards}/${totalCards} Cards`;
  }

  // Sidebar Navigation
  function renderSidebar() {
    const groups = [
      { key: 'overview', label: 'Course Backbone', color: '#d97706' },
      { key: 'rad',      label: 'Part I · Radiation Biology', color: '#0284c7' },
      { key: 'chemo',    label: 'Part II · Chemo, Targeted & EVs', color: '#6d28d9' },
      { key: 'immuno',   label: 'Part III · Immunology & TME', color: '#059669' }
    ];

    let html = '';
    groups.forEach(g => {
      const items = modules.filter(m => m.part === g.key);
      if (!items.length) return;
      html += `<div class="nav-group-label"><span class="nav-dot" style="background:${g.color}"></span>${g.label}</div>`;
      items.forEach(m => {
        const active = state.route === m.id ? 'active' : '';
        const done = state.reviewed.includes(m.id) ? 'done' : '';
        html += `
          <button class="nav-item ${active}" data-nav="${m.id}">
            <span class="nav-item-text">${m.navTitle}</span>
            <span class="nav-check ${done}" title="${done ? 'Reviewed' : 'Not reviewed yet'}">✓</span>
          </button>`;
      });
    });

    html += `<div class="nav-group-label"><span class="nav-dot" style="background:#0f766e"></span>Study Tools</div>`;
    html += `
      <button class="nav-item ${state.route === 'glossary' ? 'active' : ''}" data-nav="glossary">
        <span class="nav-item-text">Key Terms Glossary (${glossary.length})</span>
      </button>
      <button class="nav-item ${state.route === 'exam-center' ? 'active' : ''}" data-nav="exam-center">
        <span class="nav-item-text">Exam Quiz &amp; Flashcard Center</span>
      </button>
    `;

    navList.innerHTML = html;
    navList.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigate(btn.getAttribute('data-nav'));
        closeSidebar();
      });
    });
  }

  // Term Popover
  function showTermPopover(target, termName) {
    const entry = glossaryMap.get(termName.toLowerCase()) ||
      glossary.find(g => g.term.toLowerCase().includes(termName.toLowerCase()));
    if (!entry) return;
    document.getElementById('term-pop-title').textContent = entry.term;
    document.getElementById('term-pop-cat').textContent = entry.cat;
    document.getElementById('term-pop-def').textContent = entry.def;

    popover.classList.remove('hidden');
    const rect = target.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, left));
    let top = rect.top - popRect.height - 10;
    if (top < 12) top = rect.bottom + 10;
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }

  function hideTermPopover() {
    popover.classList.add('hidden');
  }

  function bindTermPopovers(rootEl) {
    rootEl.querySelectorAll('.term, .term-chip').forEach(el => {
      const name = el.getAttribute('data-term') || el.textContent.trim();
      el.addEventListener('mouseenter', () => showTermPopover(el, name));
      el.addEventListener('mouseleave', hideTermPopover);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        showTermPopover(el, name);
      });
    });
  }
  document.addEventListener('click', hideTermPopover);

  // KaTeX auto-render helper
  function renderMath(el) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  // Build Quiz HTML + Behavior
  function mountQuiz(container, questions) {
    if (!questions.length) {
      container.innerHTML = `<p style="color:var(--text-soft)">No questions available for this filter.</p>`;
      return;
    }
    let score = 0;
    let answered = 0;
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
        <span style="font-size:0.86rem;font-weight:700;color:var(--text-muted)">Self-Check Quiz (${questions.length} Questions)</span>
        <span class="quiz-score-badge" style="font-family:'JetBrains Mono',monospace;font-size:0.82rem;font-weight:700;color:var(--primary)">Score: 0 / ${questions.length}</span>
      </div>
      ${questions.map((item, idx) => `
        <div class="quiz-item" data-qidx="${idx}">
          <p class="quiz-q">${idx + 1}. ${item.q}</p>
          <div class="quiz-options">
            ${item.opts.map((opt, oIdx) => `
              <button class="quiz-opt" data-oidx="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>
            `).join('')}
          </div>
          <div class="quiz-exp hidden"></div>
        </div>
      `).join('')}
    `;

    const scoreEl = container.querySelector('.quiz-score-badge');
    container.querySelectorAll('.quiz-item').forEach(qEl => {
      const idx = Number(qEl.getAttribute('data-qidx'));
      const item = questions[idx];
      const opts = qEl.querySelectorAll('.quiz-opt');
      const expEl = qEl.querySelector('.quiz-exp');

      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.getAttribute('data-oidx'));
          opts.forEach((b, i) => {
            b.disabled = true;
            if (i === item.ans) b.classList.add('correct');
            else if (i === chosen) b.classList.add('wrong');
          });
          answered++;
          if (chosen === item.ans) score++;
          scoreEl.textContent = `Score: ${score} / ${questions.length} (${Math.round((score / answered) * 100)}%)`;
          expEl.innerHTML = `<strong>${chosen === item.ans ? '✓ Correct!' : '✕ Not quite.'}</strong> ${item.exp}`;
          expEl.classList.remove('hidden');
          renderMath(expEl);
        });
      });
    });
    renderMath(container);
  }

  // Build Flashcard Deck HTML + Behavior
  function mountFlashcards(container, cards) {
    if (!cards.length) {
      container.innerHTML = `<p style="color:var(--text-soft)">No flashcards available.</p>`;
      return;
    }
    let deck = cards.slice();
    let idx = 0;

    function drawCard() {
      const card = deck[idx];
      const cardId = card.front;
      const isMastered = state.masteredCards.includes(cardId);
      container.innerHTML = `
        <div class="fc-stage">
          <div style="font-size:0.82rem;color:var(--text-soft);font-weight:600;">
            Card ${idx + 1} of ${deck.length} ${isMastered ? '· <span style="color:var(--success)">✓ Mastered</span>' : ''}
          </div>
          <div class="fc-card" id="fc-active-card" title="Click to flip">
            <div class="fc-inner">
              <div class="fc-face fc-front">
                <span class="fc-side-tag">Question / Prompt · Click to Flip</span>
                <div class="fc-text">${card.front}</div>
              </div>
              <div class="fc-face fc-back">
                <span class="fc-side-tag">Answer</span>
                <div class="fc-text">${card.back}</div>
              </div>
            </div>
          </div>
          <div class="fc-controls">
            <button class="mm-btn" id="fc-prev">← Prev</button>
            <button class="mm-btn" id="fc-flip">Flip Card</button>
            <button class="mm-btn" id="fc-master" style="${isMastered ? 'background:var(--success-bg);border-color:var(--success);color:var(--success)' : ''}">
              ${isMastered ? '✓ Mastered' : 'Mark Mastered'}
            </button>
            <button class="mm-btn" id="fc-shuffle">Shuffle</button>
            <button class="mm-btn" id="fc-next">Next →</button>
          </div>
        </div>
      `;

      const cardEl = container.querySelector('#fc-active-card');
      const flip = () => cardEl.classList.toggle('flipped');
      cardEl.addEventListener('click', flip);
      container.querySelector('#fc-flip').addEventListener('click', flip);
      container.querySelector('#fc-prev').addEventListener('click', () => {
        idx = (idx - 1 + deck.length) % deck.length;
        drawCard();
      });
      container.querySelector('#fc-next').addEventListener('click', () => {
        idx = (idx + 1) % deck.length;
        drawCard();
      });
      container.querySelector('#fc-shuffle').addEventListener('click', () => {
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        idx = 0;
        drawCard();
      });
      container.querySelector('#fc-master').addEventListener('click', () => {
        if (state.masteredCards.includes(cardId)) {
          state.masteredCards = state.masteredCards.filter(x => x !== cardId);
        } else {
          state.masteredCards.push(cardId);
        }
        saveState();
        updateProgressUI();
        drawCard();
      });
      renderMath(container);
    }
    drawCard();
  }

  // Render a Course Module
  function renderModule(mod) {
    const idx = modules.findIndex(m => m.id === mod.id);
    const prevMod = idx > 0 ? modules[idx - 1] : null;
    const nextMod = idx < modules.length - 1 ? modules[idx + 1] : null;
    const isReviewed = state.reviewed.includes(mod.id);
    const accentMap = { overview: '#d97706', rad: '#0284c7', chemo: '#6d28d9', immuno: '#059669' };

    let overviewCardsHtml = '';
    if (mod.id === 'overview') {
      overviewCardsHtml = `
        <div class="part-cards-grid">
          <div class="part-card" data-jump="rad-1" style="border-top:3px solid #0284c7">
            <span class="part-badge rad">Part I · 5 Modules</span>
            <h3>Radiation Biology</h3>
            <p>Photon physics, ROS/DNA assays, BER/NER vs. HR/NHEJ, Necrosis/Apoptosis/Autophagy, LQ model, α/β, BED, 4 R's &amp; CCRT.</p>
          </div>
          <div class="part-card" data-jump="chemo-1" style="border-top:3px solid #6d28d9">
            <span class="part-badge chemo">Part II · 4 Modules</span>
            <h3>Chemotherapy, Targeted &amp; EVs</h3>
            <p>PK/PD, VLP, 4 resistance mechanisms, BBB/CED, -nib/-mab (CDC/ADCC), Bevacizumab, microRNA &amp; Extracellular Vesicles.</p>
          </div>
          <div class="part-card" data-jump="immuno-1" style="border-top:3px solid #059669">
            <span class="part-badge immuno">Part III · 2 Modules</span>
            <h3>Immunology, CAR-T &amp; TME</h3>
            <p>MHC/TCR, Cancer-Immunity Cycle, PD-L1 paradox, CAR-T in Malignant Glioma, Brain Metastasis (Seed &amp; Soil), Hypoxia &amp; RT–TME.</p>
          </div>
        </div>
      `;
    }

    mainContent.innerHTML = `
      <article>
        <section class="module-hero" style="--part-accent:${accentMap[mod.part] || '#0f766e'}">
          <div class="module-meta">
            <span class="part-badge ${mod.part}">${mod.partLabel}</span>
            <span class="source-tag">${mod.source}</span>
          </div>
          <h1 class="module-title">${mod.title}</h1>
          <p class="module-subtitle">${mod.subtitle}</p>
          <div class="hero-actions">
            <button id="btn-toggle-reviewed" class="btn-reviewed ${isReviewed ? 'done' : ''}">
              ${isReviewed ? '✓ Marked as Reviewed' : '○ Mark Module as Reviewed'}
            </button>
            <button class="mm-btn" id="jump-practice">Jump to Quiz &amp; Flashcards ↓</button>
          </div>
        </section>

        ${overviewCardsHtml}

        <!-- Take-Home Message Anchor -->
        <section class="takehome-box">
          <h2 class="takehome-title">★ Take-Home Messages (Exam Backbone)</h2>
          <ul class="takehome-list">
            ${mod.takeHome.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </section>

        <!-- Interactive Mindmap -->
        <section class="mindmap-card" id="module-mindmap">
          <div class="mindmap-toolbar">
            <div class="mindmap-label">
              <span>Interactive Section Mindmap</span>
              <span class="mindmap-hint">Click any node with +/− to collapse/expand · Drag to pan · Scroll to zoom</span>
            </div>
            <div class="mindmap-controls">
              <button class="mm-btn" data-mm="zoom-in" title="Zoom In">+</button>
              <button class="mm-btn" data-mm="zoom-out" title="Zoom Out">−</button>
              <button class="mm-btn" data-mm="fit">Fit</button>
              <button class="mm-btn" data-mm="collapse">Collapse</button>
              <button class="mm-btn" data-mm="expand">Expand All</button>
            </div>
          </div>
          <div class="mindmap-canvas"></div>
        </section>

        <!-- Structured Content Sections -->
        ${mod.sections.map(s => `
          <section class="study-section">
            <h2>${s.heading}</h2>
            ${s.html}
          </section>
        `).join('')}

        <!-- Illustrative Examples & Clinical Cases -->
        ${mod.examples?.length ? `
          <section class="study-section">
            <h2>Illustrative Examples &amp; Clinical Cases</h2>
            <div class="example-grid">
              ${mod.examples.map(ex => `
                <div class="example-card">
                  <h3 class="example-card-title">◆ ${ex.title}</h3>
                  <p>${ex.body}</p>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Highlighted Key Terms Strip -->
        ${mod.keyTerms?.length ? `
          <section class="study-section">
            <h2>High-Yield Key Terms to Remember <span style="font-size:0.78rem;font-family:Inter,sans-serif;font-weight:500;color:var(--text-soft)">(Hover or click any term for definition)</span></h2>
            <div class="terms-strip">
              ${mod.keyTerms.map(t => `<span class="term-chip" data-term="${t}">${t}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Interactive Self-Check Quiz & Flashcards -->
        <section class="practice-panel" id="practice-section">
          <div class="practice-tabs">
            <button class="practice-tab active" data-ptab="quiz">Self-Check Quiz (${mod.quiz?.length || 0})</button>
            <button class="practice-tab" data-ptab="cards">Flip Flashcards (${mod.flashcards?.length || 0})</button>
          </div>
          <div class="practice-body" id="practice-body"></div>
        </section>

        <!-- Prev / Next Navigation -->
        <nav class="module-footer-nav">
          ${prevMod ? `<button class="nav-step-btn" data-jump="${prevMod.id}"><span class="nav-step-label">← Previous</span>${prevMod.navTitle}</button>` : '<div></div>'}
          ${nextMod ? `<button class="nav-step-btn" data-jump="${nextMod.id}" style="text-align:right"><span class="nav-step-label">Next →</span>${nextMod.navTitle}</button>` : '<div></div>'}
        </nav>
      </article>
    `;

    // Mount interactive mindmap
    window.renderMindmap(document.getElementById('module-mindmap'), mod.mindmap, mod.part);

    // Bind reviewed toggle
    document.getElementById('btn-toggle-reviewed').addEventListener('click', () => {
      if (state.reviewed.includes(mod.id)) {
        state.reviewed = state.reviewed.filter(x => x !== mod.id);
      } else {
        state.reviewed.push(mod.id);
      }
      saveState();
      updateProgressUI();
      renderSidebar();
      renderModule(mod);
    });

    document.getElementById('jump-practice').addEventListener('click', () => {
      document.getElementById('practice-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Jump buttons
    mainContent.querySelectorAll('[data-jump]').forEach(el => {
      el.addEventListener('click', () => navigate(el.getAttribute('data-jump')));
    });

    // Practice tabs
    const pBody = document.getElementById('practice-body');
    const pTabs = mainContent.querySelectorAll('.practice-tab');
    function openTab(tab) {
      pTabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-ptab') === tab));
      if (tab === 'quiz') mountQuiz(pBody, mod.quiz || []);
      else mountFlashcards(pBody, mod.flashcards || []);
    }
    pTabs.forEach(t => t.addEventListener('click', () => openTab(t.getAttribute('data-ptab'))));
    openTab('quiz');

    bindTermPopovers(mainContent);
    renderMath(mainContent);
  }

  // Render Master Glossary
  function renderGlossary() {
    const cats = ['All', ...new Set(glossary.map(g => g.cat))];
    let activeCat = 'All';
    let query = '';

    mainContent.innerHTML = `
      <section class="module-hero">
        <div class="module-meta"><span class="part-badge overview">Master Reference</span></div>
        <h1 class="module-title">High-Yield Key Terms Glossary</h1>
        <p class="module-subtitle">All ${glossary.length} exam-essential concepts, pathways, formulas, and clinical terms across Radiation Biology, Chemotherapy, Targeted Therapy, miRNA/EVs, Immunology, and TME.</p>
      </section>
      <div class="glossary-controls">
        <input id="glossary-filter-input" type="search" placeholder="Filter terms..." style="padding:7px 12px;border-radius:8px;border:1px solid var(--border-strong);background:var(--bg-elev);color:var(--text);font-size:0.85rem;min-width:220px;" />
        ${cats.map(c => `<button class="glossary-filter-btn ${c === 'All' ? 'active' : ''}" data-gcat="${c}">${c}</button>`).join('')}
      </div>
      <div id="glossary-grid" class="glossary-grid"></div>
    `;

    const grid = document.getElementById('glossary-grid');
    function draw() {
      const q = query.trim().toLowerCase();
      const filtered = glossary.filter(g =>
        (activeCat === 'All' || g.cat === activeCat) &&
        (!q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q))
      );
      grid.innerHTML = filtered.map(g => `
        <div class="glossary-card">
          <div class="glossary-card-head">
            <span class="glossary-term">${g.term}</span>
            <span class="term-pop-cat">${g.cat}</span>
          </div>
          <p class="glossary-def">${g.def}</p>
        </div>
      `).join('') || `<p style="color:var(--text-soft)">No matching terms found.</p>`;
    }

    document.getElementById('glossary-filter-input').addEventListener('input', (e) => {
      query = e.target.value;
      draw();
    });
    mainContent.querySelectorAll('[data-gcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-gcat');
        mainContent.querySelectorAll('[data-gcat]').forEach(b => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    draw();
  }

  // Render Exam Practice Center
  function renderExamCenter() {
    let filterPart = 'all';
    let mode = 'quiz';

    mainContent.innerHTML = `
      <section class="module-hero">
        <div class="module-meta"><span class="part-badge immuno">Final Exam Prep</span></div>
        <h1 class="module-title">Interactive Exam Center &amp; Flashcard Deck</h1>
        <p class="module-subtitle">Test yourself across all 11 lectures or focus on a specific part. Instant feedback and exam explanations included for every item.</p>
      </section>
      <div class="glossary-controls">
        <button class="glossary-filter-btn active" data-epart="all">All Parts</button>
        <button class="glossary-filter-btn" data-epart="rad">Part I · Radiation Biology</button>
        <button class="glossary-filter-btn" data-epart="chemo">Part II · Chemo, Targeted &amp; EVs</button>
        <button class="glossary-filter-btn" data-epart="immuno">Part III · Immunology &amp; TME</button>
      </div>
      <section class="practice-panel">
        <div class="practice-tabs">
          <button class="practice-tab active" data-emode="quiz">Combined Multiple-Choice Exam</button>
          <button class="practice-tab" data-emode="cards">Master Flashcard Deck</button>
        </div>
        <div class="practice-body" id="exam-body"></div>
      </section>
    `;

    const examBody = document.getElementById('exam-body');
    function draw() {
      const pool = modules.filter(m => filterPart === 'all' || m.part === filterPart);
      if (mode === 'quiz') {
        const qs = pool.flatMap(m => m.quiz || []);
        mountQuiz(examBody, qs);
      } else {
        const cs = pool.flatMap(m => m.flashcards || []);
        mountFlashcards(examBody, cs);
      }
    }

    mainContent.querySelectorAll('[data-epart]').forEach(btn => {
      btn.addEventListener('click', () => {
        filterPart = btn.getAttribute('data-epart');
        mainContent.querySelectorAll('[data-epart]').forEach(b => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    mainContent.querySelectorAll('[data-emode]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-emode');
        mainContent.querySelectorAll('[data-emode]').forEach(b => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    draw();
  }

  // Global Search
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add('hidden');
      return;
    }
    const hits = [];
    modules.forEach(m => {
      const blob = `${m.title} ${m.subtitle} ${m.takeHome.join(' ')} ${m.sections.map(s => s.heading + ' ' + s.html).join(' ')}`.toLowerCase();
      if (blob.includes(q)) {
        hits.push({ title: m.title, sub: `${m.partLabel} · ${m.source}`, route: m.id });
      }
    });
    glossary.forEach(g => {
      if (g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)) {
        hits.push({ title: `Term: ${g.term}`, sub: g.def.slice(0, 95) + '…', route: 'glossary' });
      }
    });

    searchResults.innerHTML = hits.slice(0, 10).map(h => `
      <div class="search-hit" data-hit="${h.route}">
        <span class="search-hit-title">${h.title}</span>
        <span class="search-hit-sub">${h.sub}</span>
      </div>
    `).join('') || `<div class="search-hit"><span class="search-hit-sub">No results for "${searchInput.value}"</span></div>`;

    searchResults.classList.remove('hidden');
    searchResults.querySelectorAll('[data-hit]').forEach(el => {
      el.addEventListener('click', () => {
        navigate(el.getAttribute('data-hit'));
        searchInput.value = '';
        searchResults.classList.add('hidden');
      });
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape') {
      searchResults.classList.add('hidden');
      hideTermPopover();
    }
  });

  // Router
  function navigate(route, pushHash = true) {
    state.route = route;
    saveState();
    if (pushHash) history.replaceState(null, '', `#${route}`);
    renderSidebar();
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (route === 'glossary') renderGlossary();
    else if (route === 'exam-center') renderExamCenter();
    else {
      const mod = modules.find(m => m.id === route) || modules[0];
      state.route = mod.id;
      renderModule(mod);
    }
  }

  // Init
  applyTheme(state.theme);
  updateProgressUI();
  window.addEventListener('hashchange', () => {
    const h = location.hash.replace('#', '');
    if (h && h !== state.route) navigate(h, false);
  });
  const initialHash = location.hash.replace('#', '');
  navigate(initialHash || state.route || 'overview', false);
})();
