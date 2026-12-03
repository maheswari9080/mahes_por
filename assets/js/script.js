(function () {
const CREDENTIALS = window.CREDENTIALS || [];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function highlightMatch(text, query) {
  const safe = escapeHtml(text);
  const q = query.trim();
  if (!q) return safe;
  const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark class="rt-mark">$1</mark>');
}

function syncBodyScroll() {
  const projectOpen = modal && !modal.hidden;
  const spotOpen = spotlightModal && !spotlightModal.hidden;
  document.body.style.overflow = projectOpen || spotOpen ? 'hidden' : '';
}

const DOMAIN_FALLBACK = [
  { id: 'ai', label: 'Applied AI & GenAI', summary: 'Azure AI Foundry, RAG workflows, and NLP/Vision models across 80+ Microsoft modules.' },
  { id: 'fullstack', label: 'Full-Stack Web', summary: 'Responsive e-commerce & travel platforms: Green Glow, Shoplane, TravelYaari.' },
  { id: 'cloud', label: 'Azure Cloud & Security', summary: 'Cloud architecture, Microsoft Entra ID, governance, and Azure Virtual Desktop.' },
  { id: 'data', label: 'Data Science', summary: 'IBM Data Science & Machine Learning with Python, plus IBM Datathon 2026.' },
];

const PROJECTS = {
  greenglow: {
    meta: 'FULL-STACK · ECO COMMERCE',
    title: 'Green Glow — Eco E-Commerce',
    desc: 'Sustainable product storefront built for frictionless eco-conscious shopping across desktop and mobile.',
    highlights: [
      'Responsive category filtering and live cart quantity state management',
      'Streamlined checkout flow with clear pricing and product metadata',
      'Clean component structure optimized for fast page loads',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
  },
  shoplane: {
    meta: 'WEB DEVELOPMENT · RETAIL',
    title: 'Shoplane — E-Commerce Store',
    desc: 'Multi-category retail storefront featuring dynamic product detail views and persistent cart state.',
    highlights: [
      'Modular product card architecture with instant category switching',
      'Interactive product preview gallery and cart badge updates',
      'Accessible keyboard navigation and mobile-first grid layout',
    ],
    stack: ['JavaScript', 'REST Data', 'CSS Grid', 'DOM State'],
  },
  travelyaari: {
    meta: 'UI/UX & DATA · TRAVEL',
    title: 'TravelYaari — Travel Platform',
    desc: 'Destination discovery and itinerary planning interface designed for clarity and quick comparison.',
    highlights: [
      'Structured destination cards with route and schedule highlights',
      'Balanced editorial typography and responsive breakpoint hierarchy',
      'Intuitive booking & inquiry flow',
    ],
    stack: ['UI/UX Design', 'Frontend Web', 'Responsive Layout'],
  },
  callcenter: {
    meta: 'APPLIED AI · SUPPORT',
    title: 'Call Center Assistance',
    desc: 'AI-assisted customer triage and response workflow integrating conversational intelligence.',
    highlights: [
      'Automated intent classification and suggested operator responses',
      'Designed around Azure AI Foundry & NLP best practices',
      'Reduces resolution latency for high-volume support queues',
    ],
    stack: ['Applied AI', 'Azure AI', 'Python', 'NLP Workflows'],
  },
};

const readout = document.getElementById('stage-readout');
const liveRegion = document.getElementById('aria-live-region');
const nodeButtons = document.querySelectorAll('.node-btn');
const projectCards = document.querySelectorAll('.case-card[data-domain]');

let domainSpecs = DOMAIN_FALLBACK;

function activateDomain(id) {
  const spec = domainSpecs.find((n) => n.id === id);
  if (!spec) return;
  nodeButtons.forEach((btn) => {
    const active = btn.dataset.node === id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  projectCards.forEach((card) => {
    card.classList.toggle('highlighted', card.dataset.domain === id);
  });
  if (readout) readout.textContent = `${spec.label}: ${spec.summary}`;
  if (liveRegion) liveRegion.textContent = `Focused 3D domain ${spec.label}.`;
}

let sceneCtrl = null;
try {
  if (window.DOMAIN_NODES) domainSpecs = window.DOMAIN_NODES;
  if (typeof window.initNeuralScene === 'function') {
    sceneCtrl = window.initNeuralScene({
      canvas: document.getElementById('neural-canvas'),
      onSelectNode: (id) => activateDomain(id),
      onContextFailure: () => {
        document.getElementById('webgl-fallback')?.classList.add('visible');
      },
    });
  } else {
    document.getElementById('webgl-fallback')?.classList.add('visible');
  }
} catch {
  document.getElementById('webgl-fallback')?.classList.add('visible');
}

nodeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.node;
    activateDomain(id);
    sceneCtrl?.focusNode(id);
  });
});

// Scroll choreography for 3D scene
window.addEventListener('scroll', () => {
  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  sceneCtrl?.updateScroll(window.scrollY / maxScroll);
}, { passive: true });

// Portrait subtle 3D pointer tilt
const portraitCard = document.getElementById('portrait-card');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (portraitCard && !reducedMotion) {
  portraitCard.addEventListener('pointermove', (e) => {
    const r = portraitCard.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
    portraitCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  portraitCard.addEventListener('pointerleave', () => {
    portraitCard.style.transform = '';
  });
}

// Chapter Rail & Pill Nav Scroll Spy
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('[data-section]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
sections.forEach((sec) => observer.observe(sec));

// Project Inspector Modal
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalMeta = document.getElementById('modal-meta');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalHighlights = document.getElementById('modal-highlights');
const modalStack = document.getElementById('modal-stack');

let lastFocusedEl = null;

function openModal(key) {
  const data = PROJECTS[key];
  if (!data || !modal) return;
  lastFocusedEl = document.activeElement;
  modalMeta.textContent = data.meta;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;
  modalHighlights.innerHTML = data.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
  modalStack.innerHTML = data.stack.map((s) => `<span>${escapeHtml(s)}</span>`).join('');
  modal.hidden = false;
  syncBodyScroll();
  modalClose?.focus();
}

function closeModal() {
  if (modal) modal.hidden = true;
  syncBodyScroll();
  lastFocusedEl?.focus?.();
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openModal(card.dataset.project));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card.dataset.project);
    }
  });
});
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
});

// Credential Vault Search, Filter & Expand Toggle
const credGrid = document.getElementById('cred-grid');
const credCount = document.getElementById('cred-count');
const heroVaultCta = document.getElementById('hero-vault-cta');
const searchInput = document.getElementById('cred-search');
const credClearBtn = document.getElementById('cred-clear-btn');
const filterChips = document.querySelectorAll('.chip[data-cat]');
const toggleBtn = document.getElementById('cred-toggle-btn');

let currentCat = 'all';
let currentQuery = '';
let showAll = false;
const INITIAL_LIMIT = 12;

if (heroVaultCta) heroVaultCta.textContent = `Explore ${CREDENTIALS.length} Credentials`;

function renderCredentials() {
  if (!credGrid) return;
  const q = currentQuery.trim().toLowerCase();
  if (credClearBtn) credClearBtn.hidden = q.length === 0;
  const filtered = CREDENTIALS.filter((item) => {
    const matchCat = currentCat === 'all' || item.folder === currentCat;
    const matchQ = !q || item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || item.path.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (credCount) credCount.textContent = `${filtered.length} of ${CREDENTIALS.length} verified files`;

  if (filtered.length === 0) {
    credGrid.innerHTML = '<p style="grid-column:1/-1;color:var(--ink-muted);">No matching credentials found. Clear the filter to view all files.</p>';
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  const visible = showAll || q ? filtered : filtered.slice(0, INITIAL_LIMIT);
  credGrid.innerHTML = visible
    .map(
      (c) => `
      <a class="cred-item" href="${escapeHtml(encodeURI(c.path))}" target="_blank" rel="noopener">
        <span class="cred-badge">${escapeHtml(c.ext)} · ${escapeHtml(c.folder)}</span>
        <strong>${highlightMatch(c.title, currentQuery)}</strong>
      </a>`
    )
    .join('');

  if (toggleBtn) {
    const needsToggle = !q && filtered.length > INITIAL_LIMIT;
    toggleBtn.hidden = !needsToggle;
    toggleBtn.textContent = showAll ? 'Show Compact View (12)' : `Show All ${filtered.length} Credentials`;
  }
}

toggleBtn?.addEventListener('click', () => {
  showAll = !showAll;
  renderCredentials();
});

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    currentCat = chip.dataset.cat;
    showAll = false;
    filterChips.forEach((c) => c.classList.toggle('active', c === chip));
    renderCredentials();
  });
});

searchInput?.addEventListener('input', (e) => {
  currentQuery = e.target.value;
  renderCredentials();
});

credClearBtn?.addEventListener('click', () => {
  currentQuery = '';
  if (searchInput) {
    searchInput.value = '';
    searchInput.focus();
  }
  renderCredentials();
});

// Real-Time Portfolio Spotlight Search (Ctrl+K / /)
const spotlightModal = document.getElementById('spotlight-modal');
const spotlightTrigger = document.getElementById('spotlight-trigger');
const spotlightInput = document.getElementById('spotlight-input');
const spotlightClose = document.getElementById('spotlight-close');
const spotlightResults = document.getElementById('spotlight-results');
const spotlightCount = document.getElementById('spotlight-count');
const spotTabs = document.querySelectorAll('.spot-tab[data-scope]');
const spotPills = document.querySelectorAll('.spot-pill[data-query]');

const STORY_INDEX = [
  {
    title: 'Master of Computer Application (MCA)',
    sub: 'Alagappa University · Advanced software architecture, cloud & applied ML',
    keywords: 'mca alagappa university postgraduate software architecture cloud ml',
    section: '#experience',
  },
  {
    title: 'Bachelor of Computer Science',
    sub: 'Gandhigram Rural Institute · Algorithms, DBMS & full-stack web',
    keywords: 'bachelor computer science gandhigram rural institute algorithms database',
    section: '#experience',
  },
  {
    title: 'Virtual Intern — AI & Data Science (AICTE · Edunet · Microsoft)',
    sub: '36 internship records · AI & Data Science capstones & Microsoft AI Fundamentals',
    keywords: 'aicte edunet microsoft virtual intern ai data science capstones',
    section: '#experience',
  },
];

let spotScope = 'all';
let spotQuery = '';
let spotSelected = 0;
let spotMatches = [];
let spotReturnEl = null;

function buildSpotlightIndex() {
  const projectItems = Object.entries(PROJECTS).map(([key, p]) => ({
    type: 'project',
    badge: 'Build',
    title: p.title,
    sub: `${p.meta} · ${p.stack.join(', ')}`,
    searchText: `${p.title} ${p.meta} ${p.desc} ${p.stack.join(' ')} ${p.highlights.join(' ')}`.toLowerCase(),
    action: () => {
      closeSpotlight();
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      openModal(key);
    },
  }));

  const domainItems = domainSpecs.map((d) => ({
    type: 'domain',
    badge: '3D Domain',
    title: d.label,
    sub: d.summary,
    searchText: `${d.label} ${d.summary} ${d.id}`.toLowerCase(),
    action: () => {
      closeSpotlight();
      activateDomain(d.id);
      sceneCtrl?.focusNode(d.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  }));

  const storyItems = STORY_INDEX.map((s) => ({
    type: 'story',
    badge: 'Story',
    title: s.title,
    sub: s.sub,
    searchText: `${s.title} ${s.sub} ${s.keywords}`.toLowerCase(),
    action: () => {
      closeSpotlight();
      document.querySelector(s.section)?.scrollIntoView({ behavior: 'smooth' });
    },
  }));

  const credItems = CREDENTIALS.map((c) => ({
    type: 'credential',
    badge: c.ext,
    title: c.title,
    sub: `${c.folder} · ${c.category}`,
    searchText: `${c.title} ${c.category} ${c.folder} ${c.path}`.toLowerCase(),
    href: encodeURI(c.path),
  }));

  return [...projectItems, ...domainItems, ...storyItems, ...credItems];
}

const SPOTLIGHT_INDEX = buildSpotlightIndex();

function renderSpotlight() {
  if (!spotlightResults) return;
  const q = spotQuery.trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];

  spotMatches = SPOTLIGHT_INDEX.filter((item) => {
    const scopeOk = spotScope === 'all' || item.type === spotScope;
    const textOk = terms.every((t) => item.searchText.includes(t));
    return scopeOk && textOk;
  });

  const maxShown = q ? 30 : 12;
  const visible = spotMatches.slice(0, maxShown);
  if (spotlightCount) {
    spotlightCount.textContent = `${spotMatches.length} match${spotMatches.length === 1 ? '' : 'es'}`;
  }

  if (visible.length === 0) {
    spotlightResults.innerHTML = `<div class="spot-empty">No real-time matches for "${escapeHtml(spotQuery)}". Try <strong>Azure</strong>, <strong>Python</strong>, or <strong>Datathon</strong>.</div>`;
    spotSelected = -1;
    return;
  }

  if (spotSelected >= visible.length || spotSelected < 0) spotSelected = 0;

  spotlightResults.innerHTML = visible
    .map((item, idx) => {
      const cls = `spot-item${idx === spotSelected ? ' selected' : ''}`;
      if (item.href) {
        return `<a class="${cls}" href="${escapeHtml(item.href)}" target="_blank" rel="noopener" role="option" aria-selected="${idx === spotSelected}" data-idx="${idx}">
          <span class="spot-item-main">
            <span class="spot-item-title">${highlightMatch(item.title, spotQuery)}</span>
            <span class="spot-item-sub">${highlightMatch(item.sub, spotQuery)}</span>
          </span>
          <span class="spot-badge">${escapeHtml(item.badge)}</span>
        </a>`;
      }
      return `<button type="button" class="${cls}" role="option" aria-selected="${idx === spotSelected}" data-idx="${idx}">
        <span class="spot-item-main">
          <span class="spot-item-title">${highlightMatch(item.title, spotQuery)}</span>
          <span class="spot-item-sub">${highlightMatch(item.sub, spotQuery)}</span>
        </span>
        <span class="spot-badge">${escapeHtml(item.badge)}</span>
      </button>`;
    })
    .join('');

  spotlightResults.querySelectorAll('.spot-item[data-idx]').forEach((el) => {
    const idx = Number(el.dataset.idx);
    if (!visible[idx]?.href) {
      el.addEventListener('click', () => visible[idx]?.action?.());
    } else {
      el.addEventListener('click', () => closeSpotlight());
    }
  });
}

function openSpotlight(initialQuery = '') {
  if (!spotlightModal) return;
  spotReturnEl = document.activeElement;
  spotlightModal.hidden = false;
  syncBodyScroll();
  if (initialQuery && spotlightInput) {
    spotQuery = initialQuery;
    spotlightInput.value = initialQuery;
  }
  spotSelected = 0;
  renderSpotlight();
  spotlightInput?.focus();
}

function closeSpotlight() {
  if (!spotlightModal) return;
  spotlightModal.hidden = true;
  syncBodyScroll();
  spotReturnEl?.focus?.();
}

spotlightTrigger?.addEventListener('click', () => openSpotlight());
spotlightClose?.addEventListener('click', closeSpotlight);
spotlightModal?.addEventListener('click', (e) => {
  if (e.target === spotlightModal) closeSpotlight();
});
spotlightInput?.addEventListener('input', (e) => {
  spotQuery = e.target.value;
  spotSelected = 0;
  renderSpotlight();
});
spotTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    spotScope = tab.dataset.scope;
    spotSelected = 0;
    spotTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderSpotlight();
  });
});
spotPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    spotQuery = pill.dataset.query || '';
    if (spotlightInput) {
      spotlightInput.value = spotQuery;
      spotlightInput.focus();
    }
    spotSelected = 0;
    renderSpotlight();
  });
});

window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (spotlightModal?.hidden) openSpotlight();
    else closeSpotlight();
    return;
  }
  if (e.key === '/' && spotlightModal?.hidden && modal?.hidden) {
    const tag = document.activeElement?.tagName;
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      openSpotlight();
      return;
    }
  }
  if (!spotlightModal || spotlightModal.hidden) return;
  const items = spotlightResults?.querySelectorAll('.spot-item');
  if (!items || items.length === 0) {
    if (e.key === 'Escape') closeSpotlight();
    return;
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    spotSelected = (spotSelected + 1) % items.length;
    renderSpotlight();
    spotlightResults.querySelector('.spot-item.selected')?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    spotSelected = (spotSelected - 1 + items.length) % items.length;
    renderSpotlight();
    spotlightResults.querySelector('.spot-item.selected')?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && document.activeElement === spotlightInput) {
    e.preventDefault();
    items[spotSelected]?.click();
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeSpotlight();
  }
});

renderCredentials();
activateDomain('ai');

window.addEventListener('beforeunload', () => sceneCtrl?.dispose());
})();
