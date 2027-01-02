(function () {
  if (window.__bcInteractiveInit) return;
  window.__bcInteractiveInit = true;

  // 1. Progress bar
  var bar = document.createElement('div');
  bar.id = 'bc-progress';
  document.body.appendChild(bar);

  // 2. Floating Jump + Back-to-Top buttons
  var fabWrap = document.createElement('div');
  fabWrap.id = 'bc-fab-wrap';
  fabWrap.innerHTML =
    '<button id="bc-top-btn" class="bc-fab" type="button" aria-label="Back to top">Top</button>' +
    '<button id="bc-jump-btn" class="bc-fab" type="button" aria-label="Quick Jump">Jump</button>';
  document.body.appendChild(fabWrap);

  var topBtn = document.getElementById('bc-top-btn');
  var jumpBtn = document.getElementById('bc-jump-btn');
  var header = document.querySelector('header');

  function onScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = pct + '%';
    if (header) header.classList.toggle('bc-scrolled', scrollTop > 16);
    if (topBtn) topBtn.classList.toggle('bc-show', scrollTop > 320);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 3. Card spotlight & hover lift
  var cardSelectors = 'main article, main .card, main .sem-card, main .book-card, main .hub-card, main .note-card, main .concept-card';
  var cards = document.querySelectorAll(cardSelectors);
  cards.forEach(function (card) {
    card.classList.add('bc-card-fx');
    card.addEventListener('pointermove', function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  // 4. Scroll-reveal observer
  var revealTargets = document.querySelectorAll('main section, main article');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('bc-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

    revealTargets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('bc-reveal');
        io.observe(el);
      }
    });
  }

  // 5. Quick-Jump Palette (Ctrl+K or / or Jump button)
  var routes = [
    { label: 'Home', url: '/', tag: 'Main' },
    { label: 'Concept Library', url: '/concepts/', tag: 'Hub' },
    { label: 'B.Pharm Semester Notes (Sem 1-8)', url: '/bpharm/', tag: 'Hub' },
    { label: 'B.Pharm Practicals & Viva', url: '/bpharm/practicals/', tag: 'Lab' },
    { label: 'eBooks Store', url: '/books/', tag: 'Store' },
    { label: 'Semester 1 Notes', url: '/bpharm/#sem-1', tag: 'B.Pharm' },
    { label: 'Semester 2 Notes', url: '/bpharm/#sem-2', tag: 'B.Pharm' },
    { label: 'Semester 3 Notes', url: '/bpharm/#sem-3', tag: 'B.Pharm' },
    { label: 'Semester 4 Notes', url: '/bpharm/#sem-4', tag: 'B.Pharm' },
    { label: 'Semester 5 Notes', url: '/bpharm/#sem-5', tag: 'B.Pharm' },
    { label: 'Semester 6 Notes', url: '/bpharm/#sem-6', tag: 'B.Pharm' },
    { label: 'Semester 7 Notes', url: '/bpharm/#sem-7', tag: 'B.Pharm' },
    { label: 'Semester 8 Notes', url: '/bpharm/#sem-8', tag: 'B.Pharm' },
    { label: 'About BreakingConcept', url: '/about/', tag: 'Info' },
    { label: 'Contact', url: '/contact/', tag: 'Info' }
  ];

  var backdrop = document.createElement('div');
  backdrop.id = 'bc-cmd-backdrop';
  backdrop.innerHTML =
    '<div id="bc-cmd-box" role="dialog" aria-modal="true" aria-label="Quick Jump">' +
      '<input id="bc-cmd-input" type="text" placeholder="Jump to semester, concepts, practicals, eBooks..." autocomplete="off" />' +
      '<div id="bc-cmd-list"></div>' +
    '</div>';
  document.body.appendChild(backdrop);

  var input = document.getElementById('bc-cmd-input');
  var list = document.getElementById('bc-cmd-list');
  var activeIdx = 0;

  function renderList(query) {
    var q = (query || '').toLowerCase().trim();
    var filtered = routes.filter(function (r) {
      return !q || r.label.toLowerCase().includes(q) || r.tag.toLowerCase().includes(q);
    });
    activeIdx = 0;
    list.innerHTML = filtered.length
      ? filtered.map(function (r, idx) {
          return '<a class="bc-cmd-item' + (idx === 0 ? ' bc-active' : '') + '" href="' + r.url + '">' +
            '<span>' + r.label + '</span><span class="bc-cmd-tag">' + r.tag + '</span></a>';
        }).join('')
      : '<div style="padding:14px 12px;opacity:0.65;font-size:14px;">No matching section found.</div>';
  }

  function openCmd() {
    backdrop.classList.add('bc-open');
    input.value = '';
    renderList('');
    setTimeout(function () { input.focus(); }, 20);
  }
  function closeCmd() {
    backdrop.classList.remove('bc-open');
  }

  jumpBtn.addEventListener('click', openCmd);
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeCmd();
  });
  input.addEventListener('input', function () { renderList(input.value); });
  input.addEventListener('keydown', function (e) {
    var items = list.querySelectorAll('.bc-cmd-item');
    if (e.key === 'Escape') { closeCmd(); return; }
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[activeIdx].classList.remove('bc-active');
      activeIdx = (activeIdx + 1) % items.length;
      items[activeIdx].classList.add('bc-active');
      items[activeIdx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[activeIdx].classList.remove('bc-active');
      activeIdx = (activeIdx - 1 + items.length) % items.length;
      items[activeIdx].classList.add('bc-active');
      items[activeIdx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      items[activeIdx].click();
    }
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.classList.contains('bc-open') ? closeCmd() : openCmd();
    } else if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !backdrop.classList.contains('bc-open')) {
      e.preventDefault();
      openCmd();
    }
  });
})();

/* === BC PRO UI POLISH PACK JS v1 === */
(function () {
  function initFloatingNavPill() {
    const nav = document.querySelector("header nav, .nav-links, .site-nav");
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll(":scope > a"));
    if (links.length < 2) return;
    nav.classList.add("bc-pill-nav");
    let pill = nav.querySelector(".bc-nav-pill");
    if (!pill) {
      pill = document.createElement("span");
      pill.className = "bc-nav-pill";
      pill.setAttribute("aria-hidden", "true");
      nav.prepend(pill);
    }
    const pathNow = window.location.pathname.replace(/\/+$/, "") || "/";
    let activeLink = links.find((a) => {
      const href = (a.getAttribute("href") || "").replace(/\/+$/, "") || "/";
      return href === pathNow || (href !== "/" && pathNow.startsWith(href));
    }) || null;

    function movePill(el) {
      if (!el || window.innerWidth <= 768) {
        pill.style.opacity = "0";
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      const padX = 12;
      const x = rect.left - navRect.left - padX;
      const w = rect.width + padX * 2;
      pill.style.width = w.toFixed(1) + "px";
      pill.style.transform = "translate3d(" + x.toFixed(1) + "px, -50%, 0)";
      pill.style.opacity = "1";
    }

    links.forEach((a) => {
      a.addEventListener("mouseenter", () => movePill(a));
      a.addEventListener("focus", () => movePill(a));
    });
    nav.addEventListener("mouseleave", () => movePill(activeLink));
    window.addEventListener("resize", () => movePill(activeLink));
    setTimeout(() => movePill(activeLink), 60);
  }

  function initHeroSequence() {
    const hero = document.querySelector(".bc-hero, .hero, main > section:first-of-type");
    if (!hero || hero.classList.contains("lab-hero")) return;
    const targets = hero.querySelectorAll("h1, p, .hero-badge, .bc-badge, .hero-actions, .bc-hero-actions");
    targets.forEach((el, idx) => {
      if (idx < 4) el.classList.add("bc-hero-anim-" + (idx + 1));
    });
  }

  function burstConfetti(x, y) {
    const colors = ["#0f766e", "#14b8a6", "#4338ca", "#f59e0b", "#e11d48", "#38bdf8"];
    for (let i = 0; i < 22; i += 1) {
      const dot = document.createElement("span");
      dot.className = "bc-confetti-dot";
      dot.style.left = x + "px";
      dot.style.top = y + "px";
      dot.style.background = colors[i % colors.length];
      document.body.appendChild(dot);
      const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.35;
      const dist = 42 + Math.random() * 68;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 22;
      const rot = (Math.random() - 0.5) * 320;
      dot.animate(
        [
          { transform: "translate(0, 0) scale(1) rotate(0deg)", opacity: 1 },
          { transform: "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px) scale(0.4) rotate(" + rot.toFixed(0) + "deg)", opacity: 0 }
        ],
        { duration: 680 + Math.random() * 240, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
      );
      setTimeout(() => dot.remove(), 980);
    }
  }

  function initMcqConfetti() {
    document.addEventListener("click", (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (!btn) return;
      setTimeout(() => {
        const cls = (btn.className || "").toLowerCase();
        if (cls.includes("correct") && !cls.includes("incorrect") && !cls.includes("wrong")) {
          const r = btn.getBoundingClientRect();
          burstConfetti(r.left + r.width / 2, r.top + r.height / 2);
        }
      }, 45);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initFloatingNavPill();
      initHeroSequence();
      initMcqConfetti();
    });
  } else {
    initFloatingNavPill();
    initHeroSequence();
    initMcqConfetti();
  }
})();

/* BC-ENAV-PILL-v2 */
(function () {
  function initExpandNav() {
    var nav = document.getElementById('bcExpandNav');
    if (!nav) return;
    var items = nav.querySelectorAll('.bc-enav-item');
    var path = window.location.pathname || '/';
    var activeKey = 'home';
    if (path.indexOf('/3d-lab') === 0) activeKey = '3d-lab';
    else if (path.indexOf('/concepts') === 0) activeKey = 'concepts';
    else if (path.indexOf('/bpharm/practicals') === 0) activeKey = 'practicals';
    else if (path.indexOf('/bpharm') === 0) activeKey = 'notes';
    items.forEach(function (item) {
      var key = item.getAttribute('data-match');
      item.classList.toggle('is-active', key === activeKey);
      item.addEventListener('pointerdown', function () {
        items.forEach(function (el) { el.classList.remove('is-active'); });
        item.classList.add('is-active');
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExpandNav);
  } else {
    initExpandNav();
  }
})();

/* BC-MAGNETIC-BTN-v1 */
(() => {
  if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const btns = document.querySelectorAll(".bc-btn-solid, .btn-primary, .bc-btn-outline");
  btns.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
})();

/* BC-PRO-TRANSITIONS-JS-v1 */
(() => {
  document.querySelectorAll(".bc-card-cover-img").forEach((img) => {
    const done = () => {
      img.classList.add("is-loaded");
      if (img.parentElement) img.parentElement.classList.add("is-loaded");
    };
    if (img.complete) done();
    else {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    }
  });
  const tabBar = document.querySelector(".bc-widget-tabs");
  if (tabBar) {
    const tabs = Array.from(tabBar.querySelectorAll(".bc-wtab"));
    const glider = document.createElement("div");
    glider.className = "bc-tab-glider";
    tabBar.insertBefore(glider, tabBar.firstChild);
    tabBar.classList.add("has-glider");
    const move = () => {
      const active = tabBar.querySelector('.bc-wtab[aria-selected="true"]') || tabs[0];
      if (!active) return;
      glider.style.width = active.offsetWidth + "px";
      glider.style.transform = "translateX(" + active.offsetLeft + "px)";
    };
    tabs.forEach((t) => t.addEventListener("click", () => requestAnimationFrame(move)));
    window.addEventListener("resize", move, { passive: true });
    requestAnimationFrame(move);
  }
})();

/* BC-SEARCH-MODAL-v1 */
(() => {
  const openBtn = document.getElementById("bc-search-open");
  let modal = null, input = null, list = null, data = null;
  function ensureModal() {
    if (modal) return;
    modal = document.createElement("div");
    modal.id = "bc-search-modal";
    modal.innerHTML = '<div class="bc-search-dialog" role="dialog" aria-modal="true" aria-label="Search BreakingConcept"><div class="bc-search-head"><input id="bc-search-input" type="search" placeholder="Search drugs, BP107P, assays, Schedule M..." autocomplete="off" /><button type="button" class="bc-search-close" id="bc-search-close">Esc</button></div><div class="bc-search-results" id="bc-search-results"></div></div>';
    document.body.appendChild(modal);
    input = modal.querySelector("#bc-search-input");
    list = modal.querySelector("#bc-search-results");
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    modal.querySelector("#bc-search-close").addEventListener("click", closeModal);
    input.addEventListener("input", () => render(input.value));
  }
  function render(q) {
    if (!list || !data) return;
    const terms = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hits = terms.length === 0 ? data.slice(0, 8) : data.filter((it) => {
      const hay = (it.title + " " + it.desc + " " + it.tag).toLowerCase();
      return terms.every((t) => hay.includes(t));
    }).slice(0, 12);
    list.innerHTML = "";
    if (!hits.length) { list.innerHTML = '<div class="bc-sr-empty">No matching guides found.</div>'; return; }
    hits.forEach((it) => {
      const a = document.createElement("a"); a.className = "bc-sr-item"; a.href = it.url;
      const tg = document.createElement("span"); tg.className = "bc-sr-tag"; tg.textContent = it.tag;
      const tt = document.createElement("span"); tt.className = "bc-sr-title"; tt.textContent = it.title;
      const ds = document.createElement("span"); ds.className = "bc-sr-desc"; ds.textContent = it.desc;
      a.append(tg, tt, ds); list.appendChild(a);
    });
  }
  async function openModal() {
    ensureModal();
    modal.classList.add("is-open");
    input.focus();
    if (!data) {
      list.innerHTML = '<div class="bc-sr-empty">Loading guides...</div>';
      try { const res = await fetch("/search-index.json"); data = await res.json(); } catch { data = []; }
    }
    render(input.value);
  }
  function closeModal() { if (modal) modal.classList.remove("is-open"); }
  if (openBtn) openBtn.addEventListener("click", openModal);
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openModal(); }
    if (e.key === "Escape") closeModal();
  });
})();

/* BC-DESKTOP-ACTIVE-NAV-v1 */
(() => {
  const p = window.location.pathname;
  const links = Array.from(document.querySelectorAll("nav.desktop-nav a"));
  let best = null;
  links.forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (href && p.startsWith(href)) {
      if (!best || href.length > (best.getAttribute("href") || "").length) best = a;
    }
  });
  if (best) best.classList.add("is-active");
})();
