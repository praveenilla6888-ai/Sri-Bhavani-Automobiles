// Sri Bhavani Automobiles - Main Application Logic
// Handles Catalog, Vehicle Finder, Cart, Wishlist, WhatsApp Orders & Tracking

const BUSINESS_PHONE = "919494137072"; // Sri Bhavani Automobiles WhatsApp Helpline
const BUSINESS_NAME = "Sri Bhavani Automobiles";
const BUSINESS_ADDRESS = "Mummidivaram - 533216, Dr. B.R. Ambedkar Konaseema District, Andhra Pradesh, India";
const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 60;

// Application State
const state = {
  products: PRODUCTS_DATA,
  filteredProducts: [...PRODUCTS_DATA],
  cart: JSON.parse(localStorage.getItem('sba_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('sba_wishlist') || '[]'),
  activeCategory: 'all',
  activeBrand: 'all',
  searchQuery: '',
  bikeFilter: {
    brand: '',
    model: ''
  },
  sortBy: 'featured',
  activeCoupon: null,
  quickViewProduct: null,
  lastCompletedOrder: null
};

// Initialize App on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  initLucideIcons();
  setupBikeFinderDropdowns();
  setupCategoryChips();
  setupBrandFilterButtons();
  setupEventListeners();
  renderProducts();
  updateCartBadge();
  updateWishlistBadge();
  initCountdownTimer();
  init3DTilt();
  initScrollReveal();
  syncCatalogFromBackend();
});

async function syncCatalogFromBackend() {
  if (!window.SbaApi || window.SbaApi.isStaticOnly()) return;
  try {
    const data = await window.SbaApi.getProducts();
    if (Array.isArray(data.products) && data.products.length > 0) {
      state.products = data.products;
      filterProducts();
      setupCategoryChips();
    }
  } catch (err) {
    console.warn('Running with bundled catalog fallback:', err.message);
  }
}

// Render or Re-render Lucide Icons safely
function initLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ----------------------------------------------------
// CATALOG FILTERING & RENDERING
// ----------------------------------------------------

function filterProducts() {
  let result = [...state.products];

  // Category Filter
  if (state.activeCategory !== 'all') {
    result = result.filter(p => p.category === state.activeCategory);
  }

  // Brand Filter
  if (state.activeBrand !== 'all') {
    result = result.filter(p => p.brand === state.activeBrand || p.brand === 'Universal');
  }

  // Bike Filter (Brand & Model)
  if (state.bikeFilter.model) {
    const selectedModel = state.bikeFilter.model.toLowerCase();
    // Extract meaningful model tokens (e.g., "classic 350", "r15 v4", "activa", "shine 125")
    const strippedParens = selectedModel.replace(/\([^)]*\)/g, ' ').trim();
    const slashParts = strippedParens.split('/').map(s => s.trim()).filter(s => s.length >= 2);
    const modelBase = (slashParts[0] || strippedParens).replace(/\b(old|new|standard|bs3|bs4|bs6|se|xtec|reborn|j-series|heavy duty|pro)\b/g, ' ').replace(/\s+/g, ' ').trim();

    const isExactMatch = (p) => p.compatibleModels.some(model => {
      const m = model.toLowerCase();
      if (m.includes(selectedModel) || selectedModel.includes(m)) return true;
      if (slashParts.some(sp => sp.length >= 3 && (m.includes(sp) || sp.includes(m)))) return true;
      if (modelBase.length >= 4 && (m.includes(modelBase) || modelBase.includes(m))) return true;
      return false;
    });
    const isUniversalMatch = (p) =>
      p.compatibleModels.includes("Universal For All Riders") ||
      p.compatibleModels.includes("Universal For All Chain Bikes") ||
      p.compatibleModels.includes("All Bikes") ||
      p.brand === 'Universal';

    result = result.filter(p => isExactMatch(p) || isUniversalMatch(p));
    // Prioritize exact vehicle-fitment OEM parts ahead of universal items
    result.sort((a, b) => (isExactMatch(b) ? 1 : 0) - (isExactMatch(a) ? 1 : 0));
  } else if (state.bikeFilter.brand) {
    const selectedBrand = state.bikeFilter.brand;
    const brandModels = (BIKE_CATALOG[selectedBrand]?.models || []).map(m => m.toLowerCase());
    result = result.filter(p =>
      p.brand === selectedBrand ||
      p.brand === 'Universal' ||
      p.compatibleModels.some(m => brandModels.some(bm => bm.includes(m.toLowerCase()) || m.toLowerCase().includes(bm)))
    );
    result.sort((a, b) => (a.brand === selectedBrand ? -1 : 1) - (b.brand === selectedBrand ? -1 : 1));
  }

  // Search Query
  if (state.searchQuery.trim() !== '') {
    const q = state.searchQuery.toLowerCase().trim();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      (p.oemNumber || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      p.compatibleModels.some(m => m.toLowerCase().includes(q))
    );
  }

  // Sorting
  if (state.sortBy === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  state.filteredProducts = result;
  renderProducts();
}

function renderProducts() {
  const container = document.getElementById('products-grid');
  const countBadge = document.getElementById('products-count');
  
  if (countBadge) {
    countBadge.innerText = `${state.filteredProducts.length} Spares Available`;
  }

  if (!container) return;

  if (state.filteredProducts.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300">
        <div class="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <i data-lucide="package-search" class="w-8 h-8"></i>
        </div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">No Matching Spare Parts Found</h3>
        <p class="text-slate-500 max-w-md mx-auto text-sm mb-6">
          We couldn't find spares matching your filter criteria. Can't find what you need? We can source it directly for your bike!
        </p>
        <div class="flex justify-center gap-3">
          <button onclick="resetFilters()" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-sm transition">
            Reset Filters
          </button>
          <a href="https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hi Sri Bhavani Automobiles, I am looking for a spare part: ' + (state.searchQuery || state.bikeFilter.model || ''))}" 
             target="_blank" 
             class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm flex items-center gap-2 transition">
            <i data-lucide="message-circle" class="w-4 h-4"></i> Ask on WhatsApp
          </a>
        </div>
      </div>
    `;
    initLucideIcons();
    return;
  }

  container.innerHTML = state.filteredProducts.map(product => {
    const isWishlisted = state.wishlist.includes(product.id);
    const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
    const compatiblePreview = product.compatibleModels.slice(0, 2).join(", ") + 
      (product.compatibleModels.length > 2 ? ` +${product.compatibleModels.length - 2} more` : '');

    return `
      <div class="spare-card bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col group relative">
        <!-- Badge Tags -->
        <div class="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start pointer-events-none">
          ${product.badge ? `
            <span class="px-2.5 py-1 text-xs font-bold rounded-lg ${product.badge.includes('Sale') || product.badge.includes('Deal') || product.badge.includes('%') ? 'badge-sale' : 'badge-popular'} shadow-sm">
              ${product.badge}
            </span>
          ` : ''}
          ${product.isGenuine ? `
            <span class="px-2.5 py-0.5 text-[11px] font-bold rounded-md badge-oem shadow-xs flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 radar-beacon text-emerald-500"></span> 100% Genuine
            </span>
          ` : ''}
        </div>

        <!-- Wishlist Button -->
        <button onclick="toggleWishlist('${product.id}')" 
                class="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur shadow-sm border border-slate-200 flex items-center justify-center text-slate-500 hover:text-red-600 transition ${isWishlisted ? 'text-red-600 bg-red-50 border-red-200' : ''}"
                title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
          <i data-lucide="heart" class="w-4 h-4 ${isWishlisted ? 'fill-red-600' : ''}"></i>
        </button>

        <!-- Product Image Container -->
        <div class="relative bg-white border-b border-slate-100 pt-[75%] overflow-hidden cursor-pointer" onclick="openQuickView('${product.id}')">
          <img src="${product.image}" alt="${product.name}" 
               loading="lazy"
               onerror="this.onerror=null;this.src='images/logo.png';"
               class="card-img-zoom absolute inset-0 w-full h-full object-contain p-3">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
            <span class="text-slate-800 text-xs font-bold bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg flex items-center gap-1.5 mx-auto shadow-md border border-slate-200">
              <i data-lucide="eye" class="w-3.5 h-3.5 text-red-600"></i> Quick View Details
            </span>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-4 flex-1 flex flex-col justify-between">
          <div>
            <!-- Category & Brand Header -->
            <div class="flex items-center justify-between text-xs text-slate-500 mb-1.5 font-medium">
              <span class="text-red-600 font-semibold uppercase tracking-wider text-[11px]">${product.category}</span>
              <span class="bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-semibold">${product.brand}</span>
            </div>

            <!-- Title -->
            <h3 class="font-bold text-slate-900 text-base leading-snug line-clamp-2 hover:text-red-600 transition cursor-pointer mb-1.5" onclick="openQuickView('${product.id}')">
              ${product.name}
            </h3>

            <!-- Fitment / Compatible Models snippet -->
            <div class="text-xs text-slate-500 mb-2 flex items-center gap-1.5 line-clamp-1">
              <i data-lucide="bike" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
              <span class="truncate">Fits: <strong class="text-slate-700">${compatiblePreview}</strong></span>
            </div>

            <!-- OEM Number & Ratings -->
            <div class="flex items-center justify-between text-xs text-slate-500 mb-3 pt-1 border-t border-slate-100">
              <span class="font-mono text-[11px] text-slate-400">SKU: ${product.oemNumber}</span>
              <div class="flex items-center gap-1 text-amber-500">
                <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400"></i>
                <span class="font-bold text-slate-700">${product.rating}</span>
                <span class="text-slate-400 text-[11px]">(${product.reviewsCount})</span>
              </div>
            </div>
          </div>

          <!-- Price & Action Section -->
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-baseline gap-2 tabular-nums">
                <span class="text-2xl font-black text-slate-900">₹${product.price}</span>
                <span class="text-xs text-slate-400 line-through">₹${product.mrp}</span>
              </div>
              <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">${discount}% OFF</span>
            </div>

            <!-- Action Buttons Grid with 3D tactile press physics -->
            <div class="grid grid-cols-2 gap-2 mt-auto">
              <button onclick="addToCart('${product.id}')" 
                      class="btn-3d btn-primary-glow w-full py-2.5 px-3 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition group">
                <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i> Add to Cart
              </button>
              <button onclick="buyNowWhatsApp('${product.id}')" 
                      class="btn-emerald-3d btn-emerald-glow w-full py-2.5 px-3 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
                      title="Direct Buy via WhatsApp">
                <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  initLucideIcons();
  init3DTilt();
}

// ----------------------------------------------------
// BIKE FINDER WIDGET SETUP
// ----------------------------------------------------

function setupBikeFinderDropdowns() {
  const brandSelect = document.getElementById('finder-brand');
  const modelSelect = document.getElementById('finder-model');
  const statsLabel = document.getElementById('bike-finder-coverage');

  if (!brandSelect || !modelSelect) return;

  const brandNames = Object.keys(BIKE_CATALOG);
  const totalModels = brandNames.reduce((sum, b) => sum + (BIKE_CATALOG[b].models?.length || 0), 0);
  if (statsLabel) {
    statsLabel.textContent = `Covers ${brandNames.length} Brands & ${totalModels}+ Bike / Scooter Models`;
  }

  // Populate Brands with model counts
  brandSelect.innerHTML = `<option value="">-- Choose Bike / Scooter Brand (${brandNames.length} Brands) --</option>` +
    brandNames.map(brand => {
      const count = BIKE_CATALOG[brand].models.length;
      return `<option value="${brand}">${brand} (${count} models)</option>`;
    }).join('');

  brandSelect.addEventListener('change', (e) => {
    const selectedBrand = e.target.value;
    if (selectedBrand && BIKE_CATALOG[selectedBrand]) {
      modelSelect.disabled = false;
      modelSelect.innerHTML = `<option value="">-- All ${selectedBrand} Models (or pick variant) --</option>` +
        BIKE_CATALOG[selectedBrand].models.map(model => `<option value="${model}">${model}</option>`).join('');
    } else {
      modelSelect.disabled = true;
      modelSelect.innerHTML = `<option value="">First choose a brand above</option>`;
    }
  });
}

function handleBikeFinderSubmit(e) {
  if (e) e.preventDefault();
  const brandSelect = document.getElementById('finder-brand');
  const modelSelect = document.getElementById('finder-model');

  const selectedBrand = brandSelect ? brandSelect.value : '';
  const selectedModel = modelSelect ? modelSelect.value : '';

  if (!selectedBrand) {
    showToast('Please select your vehicle brand first', 'warning');
    return;
  }

  state.bikeFilter = {
    brand: selectedBrand,
    model: selectedModel
  };

  // Scroll smoothly to products section
  const productsSection = document.getElementById('products-section');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth' });
  }

  showToast(`Showing spares compatible with ${selectedModel || selectedBrand}`, 'success');
  
  // Highlight active filter tag
  renderActiveFiltersBanner();
  filterProducts();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderActiveFiltersBanner() {
  const banner = document.getElementById('active-bike-filter-banner');
  if (!banner) return;

  const hasBike = !!(state.bikeFilter.brand || state.bikeFilter.model);
  const hasSearch = !!(state.searchQuery && state.searchQuery.trim() !== '');

  if (hasBike || hasSearch) {
    banner.classList.remove('hidden');
    const parts = [];
    if (hasBike) {
      parts.push(`Vehicle: <strong class="text-red-700">${escapeHtml(state.bikeFilter.brand)} ${state.bikeFilter.model ? '- ' + escapeHtml(state.bikeFilter.model) : ''}</strong>`);
    }
    if (hasSearch) {
      parts.push(`Search: <strong class="text-red-700">"${escapeHtml(state.searchQuery.trim())}"</strong>`);
    }

    const waQuery = encodeURIComponent(`Hi Sri Bhavani Automobiles, I need genuine OEM spare parts for ${state.bikeFilter.brand} ${state.bikeFilter.model || ''}`.trim());

    banner.innerHTML = `
      <div class="bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
        <div class="flex items-center gap-2">
          <i data-lucide="check-circle-2" class="w-4 h-4 text-red-600 shrink-0"></i>
          <span class="text-slate-800">
            Filtered for: ${parts.join(' <span class="text-slate-400 mx-1">•</span> ')}
          </span>
        </div>
        <div class="flex items-center gap-3 flex-wrap">
          ${hasBike ? `<a href="https://wa.me/${BUSINESS_PHONE}?text=${waQuery}" target="_blank" class="text-xs text-emerald-700 hover:underline font-bold flex items-center gap-1"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Request Specific OEM Part</a>` : ''}
          ${hasSearch ? `<button onclick="clearHeaderSearch()" class="text-xs text-red-600 hover:text-red-800 font-bold underline flex items-center gap-1"><i data-lucide="x" class="w-3.5 h-3.5"></i> Clear Search</button>` : ''}
          ${hasBike ? `<button onclick="clearBikeFilter()" class="text-xs text-red-600 hover:text-red-800 font-bold underline flex items-center gap-1"><i data-lucide="x" class="w-3.5 h-3.5"></i> Clear Bike</button>` : ''}
        </div>
      </div>
    `;
    initLucideIcons();
  } else {
    banner.classList.add('hidden');
  }
}

function clearBikeFilter() {
  state.bikeFilter = { brand: '', model: '' };
  const brandSelect = document.getElementById('finder-brand');
  const modelSelect = document.getElementById('finder-model');
  if (brandSelect) brandSelect.value = '';
  if (modelSelect) {
    modelSelect.innerHTML = `<option value="">First choose a brand above</option>`;
    modelSelect.disabled = true;
  }
  renderActiveFiltersBanner();
  filterProducts();
  showToast('Vehicle filter cleared', 'info');
}

// ----------------------------------------------------
// CATEGORY & BRAND CHIP CONTROLS
// ----------------------------------------------------

function setupCategoryChips() {
  const container = document.getElementById('category-chips');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => `
    <button onclick="selectCategory('${cat.id}')" 
            class="category-chip px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-red-400 text-slate-700 text-xs font-bold shrink-0 transition flex items-center gap-2 ${state.activeCategory === cat.id ? 'active' : ''}">
      <i data-lucide="${cat.icon}" class="w-4 h-4 text-red-600"></i>
      <span>${cat.name}</span>
      <span class="text-[10px] opacity-75 font-extrabold">(${cat.count})</span>
    </button>
  `).join('');

  initLucideIcons();
}

function selectCategory(catId) {
  state.activeCategory = catId;
  setupCategoryChips();
  filterProducts();

  const productsSection = document.getElementById('products-section');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function setupBrandFilterButtons() {
  const brandButtons = document.querySelectorAll('.brand-pill');
  brandButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const brand = btn.dataset.brand;
      state.activeBrand = brand;
      brandButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts();
    });
  });
}

function selectBrand(brand) {
  state.activeBrand = brand;
  const brandButtons = document.querySelectorAll('.brand-pill');
  brandButtons.forEach(b => {
    if (b.dataset.brand === brand) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });
  filterProducts();

  const productsSection = document.getElementById('products-section');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function resetFilters() {
  state.activeCategory = 'all';
  state.activeBrand = 'all';
  state.searchQuery = '';
  state.bikeFilter = { brand: '', model: '' };
  state.sortBy = 'featured';

  syncSearchInputs('');
  closeSearchDropdowns();

  setupCategoryChips();
  renderActiveFiltersBanner();

  const brandButtons = document.querySelectorAll('.brand-pill');
  brandButtons.forEach(b => {
    if (b.dataset.brand === 'all') b.classList.add('active');
    else b.classList.remove('active');
  });

  filterProducts();
  showToast('Filters reset to show all spares', 'info');
}

// ----------------------------------------------------
// SEARCH & SORT CONTROLS
// ----------------------------------------------------

function syncSearchInputs(value) {
  const desktopInput = document.getElementById('main-search-input');
  const mobileInput = document.getElementById('mobile-search-input');
  const desktopClear = document.getElementById('main-search-clear');
  const mobileClear = document.getElementById('mobile-search-clear');

  if (desktopInput && desktopInput.value !== value) desktopInput.value = value;
  if (mobileInput && mobileInput.value !== value) mobileInput.value = value;

  const hasText = value.trim().length > 0;
  if (desktopClear) desktopClear.classList.toggle('hidden', !hasText);
  if (mobileClear) mobileClear.classList.toggle('hidden', !hasText);
}

function getSearchMatches(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return state.products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    (p.oemNumber || '').toLowerCase().includes(q) ||
    (p.description || '').toLowerCase().includes(q) ||
    p.compatibleModels.some(m => m.toLowerCase().includes(q))
  );
}

function renderSearchDropdown(query) {
  const dropdowns = [
    document.getElementById('search-results-dropdown'),
    document.getElementById('mobile-search-dropdown')
  ].filter(Boolean);

  const trimmed = query.trim();
  if (!trimmed) {
    dropdowns.forEach(d => {
      d.classList.add('hidden');
      d.innerHTML = '';
    });
    return;
  }

  const matches = getSearchMatches(trimmed);
  const preview = matches.slice(0, 6);

  const html = matches.length === 0
    ? `
      <div class="p-5 text-center space-y-2">
        <p class="text-xs font-bold text-slate-700">No spares found for "${escapeHtml(trimmed)}"</p>
        <p class="text-[11px] text-slate-500">Try searching by bike model (e.g. Splendor, Activa, Pulsar) or ask us on WhatsApp.</p>
        <a href="https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent('Hi Sri Bhavani Automobiles, I am looking for: ' + trimmed)}"
           target="_blank"
           class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-[11px] font-bold">
          <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Ask on WhatsApp
        </a>
      </div>
    `
    : `
      <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px]">
        <span class="font-bold text-slate-600">${matches.length} matching spare${matches.length === 1 ? '' : 's'}</span>
        <button type="button" onclick="executeHeaderSearch(event)" class="text-red-600 hover:text-red-700 font-extrabold">
          View all in catalog &darr;
        </button>
      </div>
      <div class="max-h-72 overflow-y-auto divide-y divide-slate-100">
        ${preview.map(item => `
          <div class="p-2.5 hover:bg-slate-50 flex items-center gap-3 transition cursor-pointer"
               onclick="closeSearchDropdowns(); openQuickView('${item.id}');">
            <img src="${item.image}" alt="${escapeHtml(item.name)}" class="w-11 h-11 rounded-lg object-contain bg-white p-0.5 border border-slate-200 shrink-0">
            <div class="flex-1 min-w-0">
              <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(item.name)}</div>
              <div class="text-[10px] text-slate-500 truncate">${escapeHtml(item.brand)} • SKU: ${escapeHtml(item.oemNumber || 'OEM')}</div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-xs font-black text-red-600 tabular-nums">₹${item.price}</div>
              <button type="button"
                      onclick="event.stopPropagation(); addToCart('${item.id}'); closeSearchDropdowns();"
                      class="mt-0.5 px-2 py-0.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 rounded text-[10px] font-bold transition">
                + Cart
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

  dropdowns.forEach(d => {
    d.innerHTML = html;
    d.classList.remove('hidden');
  });
  initLucideIcons();
}

function closeSearchDropdowns() {
  const dropdowns = [
    document.getElementById('search-results-dropdown'),
    document.getElementById('mobile-search-dropdown')
  ];
  dropdowns.forEach(d => {
    if (d) d.classList.add('hidden');
  });
}

function handleHeaderSearchInput(value) {
  state.searchQuery = value;
  syncSearchInputs(value);
  renderActiveFiltersBanner();
  renderSearchDropdown(value);
  filterProducts();
}

function executeHeaderSearch(e) {
  if (e) e.preventDefault();

  const desktopInput = document.getElementById('main-search-input');
  const mobileInput = document.getElementById('mobile-search-input');
  const query = (state.searchQuery || (desktopInput && desktopInput.value) || (mobileInput && mobileInput.value) || '').trim();

  if (!query) {
    showToast('Type a spare part name, bike model, or SKU to search', 'info');
    if (desktopInput && desktopInput.offsetParent !== null) desktopInput.focus();
    else if (mobileInput) mobileInput.focus();
    return;
  }

  // Search across entire catalog when submitting from main header search
  state.searchQuery = query;
  state.activeCategory = 'all';
  state.activeBrand = 'all';
  setupCategoryChips();
  const brandButtons = document.querySelectorAll('.brand-pill');
  brandButtons.forEach(b => {
    if (b.dataset.brand === 'all') b.classList.add('active');
    else b.classList.remove('active');
  });

  syncSearchInputs(query);
  closeSearchDropdowns();
  renderActiveFiltersBanner();
  filterProducts();

  const productsSection = document.getElementById('products-section');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth' });
  }
  showToast(`Found ${state.filteredProducts.length} matching spare${state.filteredProducts.length === 1 ? '' : 's'} for "${query}"`, 'info');
}

function clearHeaderSearch() {
  state.searchQuery = '';
  syncSearchInputs('');
  closeSearchDropdowns();
  renderActiveFiltersBanner();
  filterProducts();
}

function setupEventListeners() {
  const desktopInput = document.getElementById('main-search-input');
  const mobileInput = document.getElementById('mobile-search-input');

  if (desktopInput) {
    desktopInput.addEventListener('input', (e) => handleHeaderSearchInput(e.target.value));
    desktopInput.addEventListener('focus', (e) => {
      if (e.target.value.trim()) renderSearchDropdown(e.target.value);
    });
  }

  if (mobileInput) {
    mobileInput.addEventListener('input', (e) => handleHeaderSearchInput(e.target.value));
    mobileInput.addEventListener('focus', (e) => {
      if (e.target.value.trim()) renderSearchDropdown(e.target.value);
    });
  }

  // Close search dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const desktopWrap = document.getElementById('desktop-search-wrapper');
    const mobileWrap = document.getElementById('mobile-search-wrapper');
    const insideDesktop = desktopWrap && desktopWrap.contains(e.target);
    const insideMobile = mobileWrap && mobileWrap.contains(e.target);
    if (!insideDesktop && !insideMobile) {
      closeSearchDropdowns();
    }
  });

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      filterProducts();
    });
  }

  // Close modals & dropdowns on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearchDropdowns();
      closeCartDrawer();
      closeWishlistDrawer();
      closeQuickView();
      closeCheckoutModal();
      closeTrackOrderModal();
    }
  });
}

// ----------------------------------------------------
// CART LOGIC & DRAWERS
// ----------------------------------------------------

function addToCart(productId, qty = 1) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      mrp: product.mrp,
      oemNumber: product.oemNumber,
      brand: product.brand,
      image: product.image,
      quantity: qty
    });
  }

  saveCart();
  updateCartBadge();
  renderCartDrawer();
  showToast(`Added "${product.name.slice(0, 24)}..." to cart`, 'success');
  openCartDrawer();
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  renderCartDrawer();
  updateCartBadge();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  renderCartDrawer();
  updateCartBadge();
  showToast('Item removed from cart', 'info');
}

function saveCart() {
  localStorage.setItem('sba_cart', JSON.stringify(state.cart));
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge-count');
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  badges.forEach(b => {
    b.innerText = totalItems;
    if (totalItems > 0) {
      b.classList.remove('hidden');
      b.classList.remove('badge-bounce');
      void b.offsetWidth;
      b.classList.add('badge-bounce');
    } else {
      b.classList.add('hidden');
    }
  });
}

function getCartCalculations() {
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalMrp = state.cart.reduce((sum, item) => sum + (item.mrp * item.quantity), 0);
  const savings = totalMrp - subtotal;
  
  let discount = 0;
  if (state.activeCoupon) {
    if (state.activeCoupon.type === 'percent') {
      discount = Math.round((subtotal * state.activeCoupon.value) / 100);
    } else if (state.activeCoupon.type === 'flat') {
      discount = state.activeCoupon.value;
    }
  }

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  return { subtotal, totalMrp, savings, discount, shipping, grandTotal };
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const footerContainer = document.getElementById('cart-footer-summary');
  const freeShippingBar = document.getElementById('free-shipping-progress');
  const freeShippingText = document.getElementById('free-shipping-text');

  if (!container || !footerContainer) return;

  const { subtotal, savings, discount, shipping, grandTotal } = getCartCalculations();

  // Free shipping progress calculation
  if (freeShippingBar && freeShippingText) {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      freeShippingBar.style.width = '100%';
      freeShippingBar.className = 'h-2 rounded-full bg-emerald-500 transition-all duration-300';
      freeShippingText.innerHTML = `<span class="text-emerald-700 font-bold flex items-center gap-1"><i data-lucide="check" class="w-3.5 h-3.5"></i> You unlocked FREE Express Shipping!</span>`;
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      freeShippingBar.style.width = `${pct}%`;
      freeShippingBar.className = 'h-2 rounded-full bg-red-600 transition-all duration-300';
      freeShippingText.innerHTML = `Add <strong class="text-red-600 font-bold">₹${remaining}</strong> more for <strong>FREE Delivery</strong>`;
    }
  }

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="py-16 text-center px-4">
        <div class="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <i data-lucide="shopping-cart" class="w-10 h-10"></i>
        </div>
        <h4 class="text-lg font-bold text-slate-800 mb-1">Your Cart is Empty</h4>
        <p class="text-xs text-slate-500 max-w-xs mx-auto mb-6">Looks like you haven't added any bike spares or accessories yet.</p>
        <button onclick="closeCartDrawer()" class="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition">
          Browse Top Spares
        </button>
      </div>
    `;
    footerContainer.classList.add('hidden');
    initLucideIcons();
    return;
  }

  footerContainer.classList.remove('hidden');

  container.innerHTML = state.cart.map(item => `
    <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex gap-3 items-center">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-contain p-1 rounded-lg bg-white shrink-0 border border-slate-200">
      <div class="flex-1 min-w-0">
        <h5 class="text-xs font-bold text-slate-800 truncate mb-0.5">${item.name}</h5>
        <p class="text-[11px] text-slate-500 mb-1 font-mono">SKU: ${item.oemNumber}</p>
        <div class="flex items-center gap-2">
          <span class="text-sm font-extrabold text-slate-900">₹${item.price}</span>
          <span class="text-[11px] text-slate-400 line-through">₹${item.mrp}</span>
        </div>
      </div>
      <div class="flex flex-col items-end gap-2">
        <button onclick="removeFromCart('${item.id}')" class="text-slate-400 hover:text-red-600 text-xs transition" title="Remove">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
        <div class="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden shadow-xs">
          <button onclick="updateCartQty('${item.id}', -1)" class="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-bold text-xs">-</button>
          <span class="w-6 text-center text-xs font-bold text-slate-800">${item.quantity}</span>
          <button onclick="updateCartQty('${item.id}', 1)" class="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-bold text-xs">+</button>
        </div>
      </div>
    </div>
  `).join('');

  // Update Summary numbers
  document.getElementById('cart-subtotal-val').innerText = `₹${subtotal}`;
  document.getElementById('cart-savings-val').innerText = `-₹${savings}`;
  document.getElementById('cart-shipping-val').innerText = shipping === 0 ? 'FREE' : `₹${shipping}`;
  document.getElementById('cart-grandtotal-val').innerText = `₹${grandTotal}`;

  const discountRow = document.getElementById('cart-discount-row');
  if (state.activeCoupon) {
    discountRow.classList.remove('hidden');
    document.getElementById('cart-discount-val').innerText = `-₹${discount} (${state.activeCoupon.code})`;
  } else {
    discountRow.classList.add('hidden');
  }

  initLucideIcons();
}

function openCartDrawer() {
  renderCartDrawer();
  const drawer = document.getElementById('cart-drawer');
  if (drawer) drawer.classList.add('open');
  document.body.classList.add('overflow-hidden');
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (drawer) drawer.classList.remove('open');
  document.body.classList.remove('overflow-hidden');
}

// ----------------------------------------------------
// COUPON CODE LOGIC
// ----------------------------------------------------

function applyCouponCode() {
  const input = document.getElementById('coupon-input');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    showToast('Please enter a coupon code', 'warning');
    return;
  }

  if (code === 'SBA10') {
    state.activeCoupon = { code: 'SBA10', type: 'percent', value: 10 };
    showToast('Success! 10% discount applied.', 'success');
  } else if (code === 'RIDE50') {
    state.activeCoupon = { code: 'RIDE50', type: 'flat', value: 50 };
    showToast('Success! Flat ₹50 off applied.', 'success');
  } else if (code === 'MECHANIC') {
    state.activeCoupon = { code: 'MECHANIC', type: 'percent', value: 15 };
    showToast('Mechanic discount (15% off) applied.', 'success');
  } else {
    showToast('Invalid coupon code. Try "SBA10" or "RIDE50"', 'error');
    return;
  }

  renderCartDrawer();
}

// ----------------------------------------------------
// WISHLIST LOGIC
// ----------------------------------------------------

function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  const product = state.products.find(p => p.id === productId);

  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast(`Removed from Wishlist`, 'info');
  } else {
    state.wishlist.push(productId);
    showToast(`Added to Wishlist!`, 'success');
  }

  localStorage.setItem('sba_wishlist', JSON.stringify(state.wishlist));
  updateWishlistBadge();
  renderProducts();
}

function updateWishlistBadge() {
  const badges = document.querySelectorAll('.wishlist-badge-count');
  badges.forEach(b => {
    b.innerText = state.wishlist.length;
    if (state.wishlist.length > 0) {
      b.classList.remove('hidden');
      b.classList.remove('badge-bounce');
      void b.offsetWidth;
      b.classList.add('badge-bounce');
    } else {
      b.classList.add('hidden');
    }
  });
}

function openWishlistDrawer() {
  const container = document.getElementById('wishlist-items-container');
  const drawer = document.getElementById('wishlist-drawer');
  if (!container || !drawer) return;

  const wishlistedItems = state.products.filter(p => state.wishlist.includes(p.id));

  if (wishlistedItems.length === 0) {
    container.innerHTML = `
      <div class="py-16 text-center px-4">
        <div class="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <i data-lucide="heart" class="w-8 h-8"></i>
        </div>
        <h4 class="text-base font-bold text-slate-800 mb-1">Your Wishlist is Empty</h4>
        <p class="text-xs text-slate-500 mb-4">Save spares you're considering for your bike here.</p>
      </div>
    `;
  } else {
    container.innerHTML = wishlistedItems.map(item => `
      <div class="p-3 bg-white rounded-xl border border-slate-200 flex gap-3 items-center">
        <img src="${item.image}" alt="${item.name}" class="w-14 h-14 object-contain p-1 rounded-lg bg-white border border-slate-200 shrink-0">
        <div class="flex-1 min-w-0">
          <h5 class="text-xs font-bold text-slate-800 truncate">${item.name}</h5>
          <span class="text-xs font-bold text-red-600">₹${item.price}</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="addToCart('${item.id}'); toggleWishlist('${item.id}');" class="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs" title="Move to Cart">
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="toggleWishlist('${item.id}'); openWishlistDrawer();" class="p-2 text-slate-400 hover:text-red-600 rounded-lg text-xs" title="Remove">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `).join('');
  }

  drawer.classList.add('open');
  document.body.classList.add('overflow-hidden');
  initLucideIcons();
}

function closeWishlistDrawer() {
  const drawer = document.getElementById('wishlist-drawer');
  if (drawer) drawer.classList.remove('open');
  document.body.classList.remove('overflow-hidden');
}

// ----------------------------------------------------
// QUICK VIEW MODAL
// ----------------------------------------------------

function openQuickView(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  state.quickViewProduct = product;
  const modal = document.getElementById('quickview-modal');
  const container = document.getElementById('quickview-content');

  if (!modal || !container) return;

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <!-- Image Column -->
      <div class="flex flex-col gap-3">
        <div class="bg-white rounded-2xl overflow-hidden aspect-square border border-slate-200 flex items-center justify-center p-4">
          <img id="quickview-main-img" src="${product.image}" alt="${product.name}" class="w-full h-full object-contain">
        </div>
        <div class="flex gap-2">
          <img src="${product.image}" onclick="changeQuickViewImg('${product.image}')" class="w-16 h-16 rounded-xl object-contain bg-white p-1 cursor-pointer border-2 border-red-600">
        </div>

        <!-- Fitment Checker Box -->
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          <h5 class="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-2">
            <i data-lucide="shield-check" class="w-4 h-4 text-emerald-600"></i> Bike Fitment Guarantee
          </h5>
          <p class="text-xs text-slate-500 mb-2">Check if this spare fits your motorcycle:</p>
          <div class="flex gap-2">
            <input type="text" id="fitment-check-input" placeholder="e.g. Hero Splendor, Pulsar 150" class="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-red-500">
            <button onclick="testQuickViewFitment()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold">Check</button>
          </div>
          <div id="fitment-result-box" class="mt-2 text-xs hidden"></div>
        </div>
      </div>

      <!-- Specs & Buy Column -->
      <div class="flex flex-col justify-between">
        <div>
          <!-- Header -->
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2.5 py-0.5 rounded text-xs font-bold bg-red-100 text-red-700 uppercase">${product.category}</span>
            <span class="px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-700">${product.brand}</span>
            ${product.isGenuine ? `<span class="px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1"><i data-lucide="shield" class="w-3 h-3"></i> 100% OEM</span>` : ''}
          </div>

          <h2 class="text-xl font-black text-slate-900 leading-snug mb-2">${product.name}</h2>
          
          <div class="flex items-center gap-3 text-xs text-slate-500 mb-3">
            <span class="font-mono bg-slate-100 px-2 py-0.5 rounded">Part #: ${product.oemNumber}</span>
            <span class="flex items-center gap-1 text-amber-500 font-bold">
              <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400"></i> ${product.rating} (${product.reviewsCount} reviews)
            </span>
            <span class="text-emerald-600 font-semibold flex items-center gap-1">
              <i data-lucide="check" class="w-3.5 h-3.5"></i> In Stock (${product.stock} units)
            </span>
          </div>

          <!-- Price Display -->
          <div class="flex items-baseline gap-3 mb-4 p-3 bg-red-50/60 rounded-xl border border-red-100">
            <span class="text-3xl font-black text-slate-900">₹${product.price}</span>
            <span class="text-sm text-slate-400 line-through">₹${product.mrp}</span>
            <span class="text-xs font-extrabold text-white bg-red-600 px-2.5 py-1 rounded-lg">${discount}% OFF</span>
            <span class="text-xs text-slate-500 ml-auto">(Inclusive of all taxes)</span>
          </div>

          <!-- Description -->
          <p class="text-xs text-slate-600 leading-relaxed mb-4">${product.description}</p>

          <!-- Specifications Table -->
          <div class="border border-slate-200 rounded-xl overflow-hidden mb-4">
            <table class="w-full text-xs">
              <tbody class="divide-y divide-slate-100">
                ${Object.entries(product.specs || {}).map(([key, val]) => `
                  <tr class="bg-white hover:bg-slate-50/50">
                    <td class="px-3 py-2 font-semibold text-slate-500 w-1/3 bg-slate-50/80">${key}</td>
                    <td class="px-3 py-2 text-slate-800">${val}</td>
                  </tr>
                `).join('')}
                <tr class="bg-white">
                  <td class="px-3 py-2 font-semibold text-slate-500 bg-slate-50/80">Fits Vehicles</td>
                  <td class="px-3 py-2 text-slate-800 font-medium">${product.compatibleModels.join(', ')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Quantity & Order Buttons -->
        <div>
          <div class="flex items-center gap-3 mb-3">
            <div class="flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden shadow-xs">
              <button onclick="adjustQuickViewQty(-1)" class="px-3 py-2.5 text-slate-600 hover:bg-slate-100 font-bold">-</button>
              <input type="number" id="quickview-qty" value="1" min="1" max="${product.stock}" class="w-12 text-center text-sm font-bold text-slate-800 focus:outline-none">
              <button onclick="adjustQuickViewQty(1)" class="px-3 py-2.5 text-slate-600 hover:bg-slate-100 font-bold">+</button>
            </div>
            <button onclick="handleQuickViewAddToCart()" class="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 active:scale-98 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition">
              <i data-lucide="shopping-bag" class="w-4 h-4"></i> Add to Cart
            </button>
          </div>

          <button onclick="buyNowWhatsApp('${product.id}')" class="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition">
            <i data-lucide="message-circle" class="w-4 h-4"></i> Direct Instant Buy on WhatsApp
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.classList.add('overflow-hidden');
  initLucideIcons();
}

function closeQuickView() {
  const modal = document.getElementById('quickview-modal');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('overflow-hidden');
}

function adjustQuickViewQty(delta) {
  const input = document.getElementById('quickview-qty');
  if (!input) return;
  let val = parseInt(input.value) || 1;
  val = Math.max(1, val + delta);
  input.value = val;
}

function handleQuickViewAddToCart() {
  if (!state.quickViewProduct) return;
  const input = document.getElementById('quickview-qty');
  const qty = input ? parseInt(input.value) || 1 : 1;
  addToCart(state.quickViewProduct.id, qty);
  closeQuickView();
}

function testQuickViewFitment() {
  const input = document.getElementById('fitment-check-input');
  const resultBox = document.getElementById('fitment-result-box');
  if (!input || !resultBox || !state.quickViewProduct) return;

  const query = input.value.trim().toLowerCase();
  if (!query) {
    resultBox.classList.remove('hidden');
    resultBox.className = 'mt-2 text-xs p-2 rounded-lg bg-amber-50 text-amber-800 border border-amber-200';
    resultBox.innerText = 'Please enter your bike model (e.g., Pulsar, Splendor, Activa).';
    return;
  }

  const p = state.quickViewProduct;
  const isMatch = p.compatibleModels.some(m => m.toLowerCase().includes(query)) ||
                  p.compatibleModels.includes("Universal For All Riders") ||
                  p.brand === "Universal";

  resultBox.classList.remove('hidden');
  if (isMatch) {
    resultBox.className = 'mt-2 text-xs p-2.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-2 font-bold';
    resultBox.innerHTML = `✓ 100% Compatible with "${input.value}"! Exact fit guaranteed by Sri Bhavani Automobiles.`;
  } else {
    resultBox.className = 'mt-2 text-xs p-2.5 rounded-lg bg-red-50 text-red-800 border border-red-200';
    resultBox.innerHTML = `⚠️ Direct match not confirmed in standard catalog. Send us a message on WhatsApp and our mechanic will verify compatibility for "${input.value}" in 2 minutes!`;
  }
}

// ----------------------------------------------------
// WHATSAPP COMMERCE INTEGRATION
// ----------------------------------------------------

function buyNowWhatsApp(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const message = `*SRI BHAVANI AUTOMOBILES - DIRECT SPARES ORDER*\n\n` +
    `Hello Sri Bhavani Automobiles,\n` +
    `I want to purchase the following spare part:\n\n` +
    `*Product:* ${product.name}\n` +
    `*Part SKU:* ${product.oemNumber}\n` +
    `*Vehicle:* ${product.brand} (${product.compatibleModels.slice(0, 3).join(', ')})\n` +
    `*Price:* ₹${product.price} (MRP: ₹${product.mrp})\n` +
    `*Stock Status:* In Stock\n\n` +
    `Please confirm stock availability and share payment / shipping details. Thank you!`;

  window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`, '_blank');
}

function checkoutViaWhatsApp() {
  if (state.cart.length === 0) {
    showToast('Your cart is empty', 'warning');
    return;
  }

  const { subtotal, savings, discount, shipping, grandTotal } = getCartCalculations();

  let message = `*SRI BHAVANI AUTOMOBILES - CART ORDER ENQUIRY*\n\n` +
    `Hello, I would like to place an order from your website:\n\n` +
    `*--- ORDER ITEMS ---*\n`;

  state.cart.forEach((item, idx) => {
    message += `${idx + 1}. ${item.name}\n   SKU: ${item.oemNumber} | Qty: ${item.quantity} | ₹${item.price * item.quantity}\n`;
  });

  message += `\n*--- BILL SUMMARY ---*\n` +
    `Subtotal: ₹${subtotal}\n` +
    `Total Savings: ₹${savings}\n`;

  if (discount > 0) {
    message += `Coupon Discount (${state.activeCoupon.code}): -₹${discount}\n`;
  }

  message += `Shipping Fee: ${shipping === 0 ? 'FREE' : '₹' + shipping}\n` +
    `*TOTAL PAYABLE:* ₹${grandTotal}\n\n` +
    `Please confirm my order and send payment instructions (GPay / PhonePe / COD).`;

  window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`, '_blank');
}

// ----------------------------------------------------
// CHECKOUT MODAL & ORDER CREATION
// ----------------------------------------------------

function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast('Please add items to cart before proceeding to checkout', 'warning');
    return;
  }

  closeCartDrawer();
  const modal = document.getElementById('checkout-modal');
  if (!modal) return;

  const { subtotal, savings, discount, shipping, grandTotal } = getCartCalculations();

  document.getElementById('checkout-summary-items').innerHTML = state.cart.map(item => `
    <div class="flex justify-between text-xs py-1 text-slate-700">
      <span class="truncate max-w-[200px]">${item.name} × ${item.quantity}</span>
      <span class="font-bold">₹${item.price * item.quantity}</span>
    </div>
  `).join('');

  document.getElementById('checkout-summary-total').innerText = `₹${grandTotal}`;
  document.getElementById('checkout-summary-shipping').innerText = shipping === 0 ? 'FREE' : `₹${shipping}`;

  modal.classList.add('open');
  document.body.classList.add('overflow-hidden');
  initLucideIcons();
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('overflow-hidden');
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const city = document.getElementById('cust-city').value.trim();
  const pincode = document.getElementById('cust-pincode').value.trim();
  const bikeInfo = document.getElementById('cust-bike').value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'COD';

  if (!name || !phone || !address || !pincode) {
    showToast('Please fill all required shipping fields', 'warning');
    return;
  }

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  let orderData = null;

  try {
    if (window.SbaApi && !window.SbaApi.isStaticOnly()) {
      const res = await window.SbaApi.createOrder({
        customer: { name, phone, address, city, pincode, bikeInfo },
        items: state.cart.map(item => ({ id: item.id, qty: item.qty || 1 })),
        paymentMethod,
        couponCode: state.activeCoupon ? state.activeCoupon.code : ''
      });
      orderData = res.order;
      syncCatalogFromBackend();
    } else {
      const orderId = 'SBA-' + Math.floor(100000 + Math.random() * 900000);
      orderData = {
        orderId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        customer: { name, phone, address, city, pincode, bikeInfo },
        items: [...state.cart],
        paymentMethod,
        calculations: getCartCalculations(),
        status: 'Order Confirmed - Packaging in Progress'
      };
    }
  } catch (err) {
    showToast(err.message || 'Could not place order. Please check your details.', 'warning');
    if (submitBtn) submitBtn.disabled = false;
    return;
  }

  if (submitBtn) submitBtn.disabled = false;

  // Save last completed order
  state.lastCompletedOrder = orderData;
  localStorage.setItem('sba_last_order', JSON.stringify(orderData));

  // Clear cart
  state.cart = [];
  saveCart();
  updateCartBadge();

  closeCheckoutModal();
  openOrderSuccessModal(orderData);
}

function openOrderSuccessModal(order) {
  const modal = document.getElementById('order-success-modal');
  const container = document.getElementById('order-success-content');
  if (!modal || !container) return;

  container.innerHTML = `
    <div class="text-center p-6">
      <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
        <i data-lucide="check" class="w-8 h-8 stroke-[3]"></i>
      </div>
      <h3 class="text-2xl font-black text-slate-900 mb-1">Order Successfully Placed!</h3>
      <p class="text-xs text-slate-500 mb-4">Thank you for choosing Sri Bhavani Automobiles</p>

      <div id="printable-receipt" class="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-left mb-6 font-sans">
        <div class="pb-3 border-b border-slate-200 text-xs">
          <div class="flex justify-between items-start">
            <div>
              <img src="images/logo.png" alt="Sri Bhavani Automobiles" class="brand-logo-img h-8 w-auto mb-1.5">
              <h4 class="font-extrabold text-slate-900 text-sm">${BUSINESS_NAME}</h4>
              <p class="text-[11px] text-slate-500 mt-0.5">${BUSINESS_ADDRESS}</p>
              <p class="text-[11px] text-slate-500">Helpline: +91 94941 37072</p>
            </div>
            <span class="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold text-[11px]">Confirmed</span>
          </div>
          <div class="mt-2 pt-2 border-t border-slate-200/60 flex justify-between">
            <span class="text-slate-500">Order ID: <strong class="text-slate-900 font-mono text-sm">${order.orderId}</strong></span>
            <span class="text-slate-400 text-[10px]">${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>
        </div>
        <div class="py-3 text-xs border-b border-slate-200">
          <p class="font-bold text-slate-800">${order.customer.name} (${order.customer.phone})</p>
          <p class="text-slate-600 text-[11px]">${order.customer.address}, ${order.customer.city} - ${order.customer.pincode}</p>
          ${order.customer.bikeInfo ? `<p class="text-red-600 text-[11px] font-semibold mt-1">Vehicle: ${order.customer.bikeInfo}</p>` : ''}
        </div>
        <div class="pt-3 flex justify-between items-center text-xs">
          <span class="text-slate-500">Payment Mode: <strong class="text-slate-800">${order.paymentMethod}</strong></span>
          <span class="text-base font-black text-red-600">Total: ₹${order.calculations.grandTotal}</span>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-3">
        <button onclick="forwardOrderToWhatsApp('${order.orderId}')" class="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition shadow-sm">
          <i data-lucide="message-circle" class="w-4 h-4"></i> Notify on WhatsApp
        </button>
        <button onclick="window.print()" class="py-3 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition">
          <i data-lucide="printer" class="w-4 h-4"></i> Print Bill
        </button>
        <button onclick="closeOrderSuccessModal()" class="py-3 px-5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition">
          Done
        </button>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.classList.add('overflow-hidden');
  initLucideIcons();
}

function closeOrderSuccessModal() {
  const modal = document.getElementById('order-success-modal');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('overflow-hidden');
}

function forwardOrderToWhatsApp(orderId) {
  const order = state.lastCompletedOrder;
  if (!order) return;

  const msg = `*CONFIRMED ORDER #${order.orderId}*\n` +
    `Customer: ${order.customer.name}\n` +
    `Phone: ${order.customer.phone}\n` +
    `Address: ${order.customer.address}, ${order.customer.city} - ${order.customer.pincode}\n` +
    `Vehicle: ${order.customer.bikeInfo || 'N/A'}\n` +
    `Items Count: ${order.items.length}\n` +
    `Total Amount: ₹${order.calculations.grandTotal} (${order.paymentMethod})\n\n` +
    `Please confirm tracking number once dispatched.`;

  window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ----------------------------------------------------
// LIVE ORDER TRACKING SIMULATOR
// ----------------------------------------------------

function openTrackOrderModal() {
  const modal = document.getElementById('track-order-modal');
  if (modal) modal.classList.add('open');
  document.body.classList.add('overflow-hidden');
  initLucideIcons();
}

function closeTrackOrderModal() {
  const modal = document.getElementById('track-order-modal');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('overflow-hidden');
}

async function handleTrackOrderSubmit(e) {
  if (e) e.preventDefault();
  const input = document.getElementById('track-order-input');
  const resultContainer = document.getElementById('track-order-result');

  if (!input || !resultContainer) return;

  const ref = input.value.trim();
  if (!ref) {
    showToast('Please enter your Order ID or registered Mobile Number', 'warning');
    return;
  }

  resultContainer.classList.remove('hidden');
  resultContainer.innerHTML = `<div class="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-500">Checking order ${escapeHtml(ref.toUpperCase())}...</div>`;

  let order = null;
  try {
    if (window.SbaApi && !window.SbaApi.isStaticOnly()) {
      const data = await window.SbaApi.trackOrder(ref);
      order = data.order;
    } else {
      const saved = JSON.parse(localStorage.getItem('sba_last_order') || 'null');
      if (saved && (saved.orderId.toUpperCase() === ref.toUpperCase() || (saved.customer && saved.customer.phone.includes(ref)))) {
        order = saved;
      } else {
        order = { orderId: ref.toUpperCase(), status: 'In Transit', courierRef: 'DTDC-88492018', items: [] };
      }
    }
  } catch (err) {
    resultContainer.innerHTML = `
      <div class="mt-4 p-4 bg-red-50 border border-red-200 rounded-2xl text-left text-xs text-red-800">
        <p class="font-bold mb-1">Order Not Found</p>
        <p>${escapeHtml(err.message)}. Sample Order IDs: <span class="font-mono font-bold">SBA-ORD-2026-9042</span> or <span class="font-mono font-bold">SBA-582914</span>.</p>
      </div>
    `;
    return;
  }

  const steps = Array.isArray(order.timeline) && order.timeline.length ? order.timeline : [
    { title: 'Order Verified & Confirmed', detail: 'Sri Bhavani Automobiles Main Store', time: order.date || '', state: 'done' },
    { title: 'Quality Tested & Packed', detail: '100% genuine seal applied by technician', time: '', state: 'done' },
    { title: 'Dispatched via Express Courier', detail: `AWB #${order.courierRef || 'DTDC-88492018'} | Expected Delivery: 24-48 Hours`, time: '', state: 'active' }
  ];

  resultContainer.innerHTML = `
    <div class="mt-4 p-5 bg-slate-50 border border-slate-200 rounded-2xl text-left">
      <div class="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
        <div>
          <span class="text-xs text-slate-500">Tracking Reference:</span>
          <h4 class="font-mono font-bold text-slate-900">${escapeHtml(order.orderId)}</h4>
          ${order.customer ? `<p class="text-[11px] text-slate-500">${escapeHtml(order.customer.name)} • ${escapeHtml(order.customer.city || '')}</p>` : ''}
        </div>
        <span class="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
          <i data-lucide="truck" class="w-3.5 h-3.5"></i> ${escapeHtml(order.status)}
        </span>
      </div>

      <!-- Timeline Steps -->
      <div class="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-500">
        ${steps.map(step => {
          const dotClass = step.state === 'done'
            ? 'bg-emerald-600 ring-emerald-200'
            : step.state === 'active'
              ? 'bg-amber-500 ring-amber-200'
              : 'bg-slate-300 ring-slate-200';
          return `
            <div class="relative ${step.state === 'pending' ? 'opacity-60' : ''}">
              <span class="absolute -left-6 top-0 w-4 h-4 rounded-full ${dotClass} border-2 border-white ring-2"></span>
              <h5 class="text-xs font-bold text-slate-900">${escapeHtml(step.title)}</h5>
              <p class="text-[11px] text-slate-500">${escapeHtml(step.detail)}</p>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  initLucideIcons();
}

// ----------------------------------------------------
// MECHANIC / B2B WORKSHOP ENQUIRY
// ----------------------------------------------------

async function handleWorkshopEnquiry(e) {
  if (e) e.preventDefault();
  const name = (document.getElementById('b2b-name')?.value || '').trim();
  const garage = (document.getElementById('b2b-garage')?.value || '').trim();
  const phone = (document.getElementById('b2b-phone')?.value || '').trim();
  const city = (document.getElementById('b2b-city')?.value || '').trim();

  try {
    if (window.SbaApi && !window.SbaApi.isStaticOnly()) {
      const res = await window.SbaApi.submitInquiry({
        type: 'workshop_b2b',
        customerType: 'Garage / Workshop Mechanic',
        name,
        garageName: garage,
        phone,
        city,
        message: 'Requested wholesale dealer pricing & rate chart'
      });
      showToast(`Workshop inquiry #${res.inquiry.inquiryId} saved!`, 'success');
    }
  } catch (err) {
    console.warn('Workshop inquiry API error:', err.message);
  }

  const msg = `*SRI BHAVANI AUTOMOBILES - GARAGE / WORKSHOP B2B INQUIRY*\n\n` +
    `Mechanic / Owner: ${name}\n` +
    `Garage Name: ${garage}\n` +
    `Phone: ${phone}\n` +
    `City: ${city}\n\n` +
    `I am interested in bulk wholesale discount prices for 2-wheeler genuine spare parts. Please share mechanic rate chart and terms.`;

  if (e && e.target && typeof e.target.reset === 'function') e.target.reset();
  window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ----------------------------------------------------
// TOAST NOTIFICATIONS & UTILITIES
// ----------------------------------------------------

function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const typeStyles = {
    success: 'bg-white text-emerald-800 border border-emerald-200 shadow-xl',
    error: 'bg-white text-red-800 border border-red-200 shadow-xl',
    warning: 'bg-white text-amber-800 border border-amber-200 shadow-xl',
    info: 'bg-white text-slate-800 border border-slate-200 shadow-xl'
  };

  const icons = {
    success: 'check-circle-2',
    error: 'alert-circle',
    warning: 'alert-triangle',
    info: 'info'
  };

  toast.className = `toast px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2.5 shadow-xl ${typeStyles[type] || typeStyles.info}`;
  toast.innerHTML = `
    <i data-lucide="${icons[type] || 'info'}" class="w-4 h-4 shrink-0"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  initLucideIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Flash Deal Countdown Timer (Ends at midnight or rolling 12 hours)
function initCountdownTimer() {
  function updateTimer() {
    const hoursElem = document.getElementById('deal-hours');
    const minsElem = document.getElementById('deal-mins');
    const secsElem = document.getElementById('deal-secs');

    if (!hoursElem) return;

    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const diff = endOfDay - now;
    if (diff <= 0) return;

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    hoursElem.innerText = String(hours).padStart(2, '0');
    minsElem.innerText = String(minutes).padStart(2, '0');
    secsElem.innerText = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Toggle Mobile Menu
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-nav-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

// ----------------------------------------------------
// 3D INTERACTIVE MOUSE TILT ENGINE
// ----------------------------------------------------
function init3DTilt() {
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;

  const cards = document.querySelectorAll('.spare-card, .category-card-tile, .stat-card-elevate');
  cards.forEach(card => {
    if (card.dataset.tiltBound || card.querySelector('form, select, input')) return;
    card.dataset.tiltBound = 'true';

    let bounds;
    let isHovered = false;

    card.addEventListener('mouseenter', () => {
      bounds = card.getBoundingClientRect();
      isHovered = true;
      card.style.transition = 'transform 0.14s ease-out, box-shadow 0.25s ease';
    });

    card.addEventListener('mousemove', (e) => {
      if (!isHovered || !bounds) return;
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;
      const xPct = (mouseX / bounds.width) - 0.5;
      const yPct = (mouseY / bounds.height) - 0.5;

      const rotX = (-yPct * 3.5).toFixed(2);
      const rotY = (xPct * 3.5).toFixed(2);

      card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      isHovered = false;
      card.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.transform = '';
    });
  });
}

// ----------------------------------------------------
// EXECUTIVE SCROLL REVEAL ENGINE
// ----------------------------------------------------
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-on-scroll');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('reveal-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach(el => observer.observe(el));
}


