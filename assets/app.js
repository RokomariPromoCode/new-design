(function() {
  // Utils
  const qs = (sel, scope = document) => scope.querySelector(sel);
  const qsa = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  async function fetchJson(url) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error('Failed to load', url, err);
      return [];
    }
  }

  const CATEGORIES = [
    { key: 'best_seller', name: 'Best Seller', json: 'data/best_seller.json', page: 'best-seller.html' },
    { key: 'books', name: 'Books', json: 'data/books.json', page: 'books.html' },
    { key: 'electronics', name: 'Electronics', json: 'data/electronics.json', page: 'electronics.html' },
    { key: 'foods', name: 'Foods', json: 'data/foods.json', page: 'foods.html' },
    { key: 'kids_toys', name: 'Kids Toys', json: 'data/kids-toys.json', page: 'kids-toys.html' },
    { key: 'beauty', name: 'Beauty', json: 'data/beauty.json', page: 'beauty.html' },
    { key: 'others', name: 'Others', json: 'data/others.json', page: 'others.html' }
  ];

  const DataStore = {
    cache: {},
    async getCategoryData(key) {
      if (this.cache[key]) return this.cache[key];
      const cat = CATEGORIES.find(c => c.key === key);
      if (!cat) return [];
      const data = await fetchJson(cat.json);
      this.cache[key] = data;
      return data;
    },
    async preloadAll() {
      await Promise.all(CATEGORIES.map(c => this.getCategoryData(c.key)));
      return this.cache;
    }
  };

  // Card factory
  function createPromoCard(item, options = {}) {
    const card = document.createElement('article');
    card.className = 'promo-card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'promo-card-image';
    const img = document.createElement('img');
    img.alt = item.title ? item.title : 'Product image';
    img.src = item.img || 'assets/placeholder.png';
    img.addEventListener('error', () => {
      img.src = 'assets/placeholder.png';
    });
    imgWrap.appendChild(img);

    const body = document.createElement('div');
    body.className = 'promo-card-body';

    const title = document.createElement('h4');
    title.className = 'promo-title';
    title.textContent = item.title || 'Untitled item';
    body.appendChild(title);

    const meta = document.createElement('div');
    meta.className = 'promo-meta';
    let metaCount = 0;
    if (item.author) {
      const span = document.createElement('span');
      span.textContent = 'লেখক: ' + item.author;
      meta.appendChild(span);
      metaCount++;
    }
    if (item.seller) {
      if (metaCount > 0) {
        const dot = document.createElement('span');
        dot.className = 'promo-meta-dot';
        dot.textContent = '•';
        meta.appendChild(dot);
      }
      const span = document.createElement('span');
      span.textContent = 'বিক্রেতা: ' + item.seller;
      meta.appendChild(span);
      metaCount++;
    }
    if (metaCount > 0) {
      body.appendChild(meta);
    }

    if (item.desc) {
      const desc = document.createElement('p');
      desc.className = 'promo-desc';
      desc.textContent = item.desc;
      body.appendChild(desc);
    }

    const cta = document.createElement('div');
    cta.className = 'promo-cta';

    const hint = document.createElement('span');
    hint.className = 'promo-hint';
    hint.textContent = 'ডিসকাউন্ট পেতে এখানে কিনুন';
    cta.appendChild(hint);

    const btn = document.createElement('a');
    btn.className = 'btn btn-primary';

    if (item.link) {
      btn.href = item.link;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      btn.textContent = options.buttonText || 'Get Discount';
    } else {
      btn.href = 'javascript:void(0)';
      btn.classList.add('btn-disabled');
      btn.textContent = 'Link not provided';
    }
    cta.appendChild(btn);

    body.appendChild(cta);

    card.appendChild(imgWrap);
    card.appendChild(body);

    return card;
  }

  function createSeeMoreCard(categoryName, pageUrl) {
    const card = document.createElement('article');
    card.className = 'promo-card see-more-card';

    const body = document.createElement('div');
    body.className = 'see-more-body';

    const h = document.createElement('h4');
    h.className = 'see-more-title';
    h.textContent = `আরো ${categoryName} ডিল দেখুন`;
    body.appendChild(h);

    const p = document.createElement('p');
    p.className = 'see-more-text';
    p.textContent = 'সমস্ত কুপন, ব্যাংক অফার ও সিজনাল ডিসকাউন্ট এক জায়গায় পেতে বিস্তারিত পেইজে চলে যান।';
    body.appendChild(p);

    const btn = document.createElement('a');
    btn.href = pageUrl;
    btn.className = 'btn btn-primary';
    btn.textContent = 'See more deals';
    body.appendChild(btn);

    card.appendChild(body);
    return card;
  }

  // Header search
  function initHeaderSearch() {
    const input = qs('#site-search');
    const dropdown = qs('#search-results');
    const clearBtn = qs('.search-clear');
    if (!input || !dropdown || !clearBtn) return;

    let allItems = [];
    let isLoaded = false;

    DataStore.preloadAll().then(cache => {
      allItems = [];
      CATEGORIES.forEach(cat => {
        const items = cache[cat.key] || [];
        items.forEach(it => {
          allItems.push({
            ...it,
            _categoryKey: cat.key,
            _categoryName: cat.name
          });
        });
      });
      isLoaded = true;
    });

    function closeDropdown() {
      dropdown.classList.remove('visible');
      dropdown.innerHTML = '';
    }

    function renderResults(results, query) {
      if (!results.length) {
        dropdown.innerHTML = `
          <div class="search-empty-state">
            "${escapeHtml(query)}" এর জন্য কোনো রেজাল্ট পাওয়া যায়নি। অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন।
          </div>
        `;
        dropdown.classList.add('visible');
        return;
      }

      const limited = results.slice(0, 10);
      const itemsHtml = limited.map(item => {
        const metaParts = [];
        if (item.author) metaParts.push('লেখক: ' + escapeHtml(item.author));
        if (item.seller) metaParts.push('বিক্রেতা: ' + escapeHtml(item.seller));
        const metaText = metaParts.join(' • ');
        return `
          <li class="search-result-item" data-link="${item.link ? escapeHtml(item.link) : ''}" data-category-page="${escapeHtml(getCategoryPageUrl(item._categoryKey))}">
            <div class="search-result-title">${escapeHtml(item.title || 'Untitled')}</div>
            <div class="search-result-meta">
              ${metaText || ''}
              <span class="search-result-category">${escapeHtml(item._categoryName)}</span>
            </div>
          </li>
        `;
      }).join('');

      dropdown.innerHTML = `
        <div class="search-result-header">Top results</div>
        <ul class="search-result-list">
          ${itemsHtml}
        </ul>
      `;
      dropdown.classList.add('visible');
    }

    function getCategoryPageUrl(key) {
      const cat = CATEGORIES.find(c => c.key === key);
      return cat ? cat.page : 'index.html';
    }

    function handleInput() {
      const query = input.value.trim();
      if (query.length === 0) {
        clearBtn.classList.remove('visible');
        closeDropdown();
        return;
      }
      clearBtn.classList.add('visible');

      if (query.length < 2 || !isLoaded) {
        closeDropdown();
        return;
      }

      const lower = query.toLowerCase();
      const results = allItems.filter(item => {
        return [item.title, item.author, item.seller].some(field =>
          field && String(field).toLowerCase().includes(lower)
        );
      });

      renderResults(results, query);
    }

    input.addEventListener('input', handleInput);

    clearBtn.addEventListener('click', () => {
      input.value = '';
      clearBtn.classList.remove('visible');
      closeDropdown();
      input.focus();
    });

    dropdown.addEventListener('click', e => {
      const li = e.target.closest('.search-result-item');
      if (!li) return;
      const link = li.getAttribute('data-link');
      const categoryPage = li.getAttribute('data-category-page') || 'index.html';
      if (link) {
        window.open(link, '_blank', 'noopener');
      } else {
        window.location.href = categoryPage;
      }
      closeDropdown();
    });

    document.addEventListener('click', e => {
      if (!dropdown.contains(e.target) && !input.contains(e.target)) {
        closeDropdown();
      }
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDropdown();
        input.blur();
      }
    });
  }

  // Home page category rows
  async function initHomePage() {
    const anchor = qs('#home-cards-anchor');
    if (!anchor) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'cat-rows';

    for (const cat of CATEGORIES) {
      const section = document.createElement('section');
      section.className = 'cat-row';

      const header = document.createElement('div');
      header.className = 'cat-row-header';

      const h = document.createElement('h2');
      h.className = 'cat-row-title';
      h.textContent = `Rokomari Promocode For ${cat.name}`;
      header.appendChild(h);

      const controls = document.createElement('div');
      controls.className = 'cat-row-controls';

      const leftBtn = document.createElement('button');
      leftBtn.className = 'scroll-btn scroll-left';
      leftBtn.setAttribute('aria-label', 'Scroll left');
      leftBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';

      const rightBtn = document.createElement('button');
      rightBtn.className = 'scroll-btn scroll-right';
      rightBtn.setAttribute('aria-label', 'Scroll right');
      rightBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';

      controls.appendChild(leftBtn);
      controls.appendChild(rightBtn);
      header.appendChild(controls);
      section.appendChild(header);

      const trackWrapper = document.createElement('div');
      trackWrapper.className = 'cat-row-track-wrapper';

      const track = document.createElement('div');
      track.className = 'cat-row-track';
      trackWrapper.appendChild(track);
      section.appendChild(trackWrapper);

      wrapper.appendChild(section);

      // Load data
      const items = await DataStore.getCategoryData(cat.key);
      const subset = items.slice(0, 8);
      subset.forEach(item => {
        const card = createPromoCard(item);
        track.appendChild(card);
      });
      const seeMore = createSeeMoreCard(cat.name, cat.page);
      track.appendChild(seeMore);

      const scrollAmount = () => trackWrapper.clientWidth * 0.8;

      leftBtn.addEventListener('click', () => {
        trackWrapper.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
      });
      rightBtn.addEventListener('click', () => {
        trackWrapper.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
      });
    }

    anchor.appendChild(wrapper);
  }

  // Category pages
  async function initCategoryPage() {
    const main = qs('#main[data-cards="true"]');
    if (!main) return;

    const src = main.getAttribute('data-src');
    if (!src) return;

    const grid = document.createElement('div');
    grid.className = 'promo-grid';
    main.appendChild(grid);

    const items = await fetchJson(src);
    if (!items.length) {
      const p = document.createElement('p');
      p.textContent = 'এই ক্যাটাগরির জন্য এখনো কোনো অফার যোগ করা হয়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।';
      main.appendChild(p);
      return;
    }

    items.forEach(item => {
      const card = createPromoCard(item);
      grid.appendChild(card);
    });
  }

  // Hamburger
  function initHamburger() {
    const toggle = qs('.nav-toggle');
    const nav = qs('.main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', e => {
      e.stopPropagation();
      nav.classList.toggle('open');
      toggle.classList.toggle('open');
    });

    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      }
    });

    qsa('.main-nav a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderSearch();
    initHamburger();
    initHomePage();
    initCategoryPage();
  });
})();
