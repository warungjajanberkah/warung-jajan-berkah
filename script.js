const PRODUCTS = [
  // KATEGORI 1: ANEKA KERIPIK (4 Produk)
  {
    id: 'kr1',
    name: "Keripik Pisang Manis Karamel",
    category: 'keripik',
    catLabel: 'Aneka Keripik',
    prices: { '250g': 15000, '500g': 28000, '1Kg': 52000 },
    oldPrices: { '250g': 18000, '500g': 34000, '1Kg': 62000 },
    stock: 35,
    spec: 'Pisang Kepok Pilihan Lapis Gula Aren/Karamel',
    desc: 'Keripik pisang kepok iris tipis renyah dengan balutan karamel manis legit khas dapur rumahan Tapango.',
    image: 'images/pisang karamel.png',
    emoji: '🍌',
    featured: true
  },
  {
    id: 'kr2',
    name: "Keripik Pisang Gurih Asin",
    category: 'keripik',
    catLabel: 'Aneka Keripik',
    prices: { '250g': 14000, '500g': 26000, '1Kg': 48000 },
    oldPrices: { '250g': 17000, '500g': 32000, '1Kg': 58000 },
    stock: 40,
    spec: 'Original Gurih Renyah Tidak Keras',
    desc: 'Keripik pisang rasa gurih asin alami tanpa pemanis buatan, cocok untuk teman minum teh atau kopi.',
    image: 'images/pisang gurih asin.jpg',
    emoji: '🍌',
    featured: false
  },
  {
    id: 'kr3',
    name: "Keripik Singkong Balado Pedas Manis",
    category: 'keripik',
    catLabel: 'Aneka Keripik',
    prices: { '250g': 13000, '500g': 24000, '1Kg': 45000 },
    oldPrices: { '250g': 16000, '500g': 30000, '1Kg': 54000 },
    stock: 32,
    spec: 'Singkong Mentega Empuk Bumbu Balado Asli',
    desc: 'Keripik singkong renyah tidak keras dengan bumbu balado cabai asli yang pedas manis nagih.',
    image: 'images/singkong balado.jpg',
    emoji: '🌶️',
    featured: false
  },
  {
    id: 'kr4',
    name: "Keripik Sukun Renyah Gurih",
    category: 'keripik',
    catLabel: 'Aneka Keripik',
    prices: { '250g': 16000, '500g': 30000, '1Kg': 56000 },
    oldPrices: { '250g': 20000, '500g': 36000, '1Kg': 68000 },
    stock: 20,
    spec: 'Buah Sukun Tua Pilihan Khas Sulawesi',
    desc: 'Cemilan favorit khas Sulawesi Barat, irisan buah sukun digoreng garing dengan bumbu bawang gurih.',
    image: 'images/keripik sukun.png',
    emoji: '🥔',
    featured: false
  },

  // KATEGORI 2: KACANG & STIK GURIH (5 Produk)
  {
    id: 'kc1',
    name: "Kacang Telur Renyah Manis Gurih",
    category: 'kacang',
    catLabel: 'Kacang & Stik',
    prices: { '250g': 18000, '500g': 34000, '1Kg': 64000 },
    oldPrices: { '250g': 22000, '500g': 40000, '1Kg': 75000 },
    stock: 45,
    spec: 'Kacang Tanah Pilihan Balutan Telur & Bawang',
    desc: 'Kacang tanah sangrai pilihan berbalut adonan telur renyah di luar dan empuk di dalam, tidak keras di gigi.',
    image: 'images/kacang telur.png',
    emoji: '🥜',
    featured: true
  },
  {
    id: 'kc5',
    name: "Kacang Kribo",
    category: 'kacang',
    catLabel: 'Kacang & Stik',
    prices: { '250g': 18000, '500g': 34000, '1Kg': 64000 },
    oldPrices: { '250g': 22000, '500g': 40000, '1Kg': 76000 },
    stock: 36,
    spec: 'Balutan Tepung Krispi Keriting Gurih Renyah',
    desc: 'Kacang tanah pilihan berbalut tepung keriting ekstra renyah dengan rasa gurih bawang yang nagih.',
    image: 'images/kacang kribo.png',
    emoji: '🥜',
    featured: true
  },
  {
    id: 'kc2',
    name: "Stik Bawang Daun Seledri Renyah",
    category: 'kacang',
    catLabel: 'Kacang & Stik',
    prices: { '250g': 14000, '500g': 26000, '1Kg': 48000 },
    oldPrices: { '250g': 18000, '500g': 32000, '1Kg': 58000 },
    stock: 38,
    spec: 'Bawang Putih Asli + Irisan Seledri Segar',
    desc: 'Stik kue bawang klasik aroma seledri dan bawang putih yang harum, renyah, dan gurih hingga gigitan terakhir.',
    image: 'images/stik bawang.png',
    emoji: '🥨',
    featured: false
  },
  {
    id: 'kc3',
    name: "Kacang Bawang Goreng Daun Jeruk",
    category: 'kacang',
    catLabel: 'Kacang & Stik',
    prices: { '250g': 19000, '500g': 36000, '1Kg': 68000 },
    oldPrices: { '250g': 23000, '500g': 42000, '1Kg': 80000 },
    stock: 28,
    spec: 'Kacang Kupas Besar Taburan Bawang & Daun Jeruk',
    desc: 'Kacang tanah kupas digoreng keemasan dengan irisan bawang putih krispi dan harum daun jeruk purut.',
    image: 'images/kacang bawang goreng daun jeruk.png',
    emoji: '🧄',
    featured: false
  },
  {
    id: 'kc4',
    name: "Basreng Pedas Daun Jeruk",
    category: 'kacang',
    catLabel: 'Kacang & Stik',
    prices: { '250g': 16000, '500g': 30000, '1Kg': 55000 },
    oldPrices: { '250g': 20000, '500g': 36000, '1Kg': 65000 },
    stock: 30,
    spec: 'Bakso Ikan Renyah Bumbu Cikruh Pedas',
    desc: 'Jajanan kekinian favorit anak muda & mahasiswa, irisan bakso goreng renyah dengan bumbu pedas daun jeruk.',
    image: 'images/basreng pedas daun jeruk.png',
    emoji: '🔥',
    featured: false
  },

  // KATEGORI 3: KUE KERING & MINYAK (4 Produk)
  {
    id: 'ku1',
    name: "Kue Bimoli",
    category: 'kue',
    catLabel: 'Kue Kering & Minyak',
    prices: { '250g': 20000, '500g': 38000, '1Kg': 72000 },
    oldPrices: { '250g': 25000, '500g': 45000, '1Kg': 85000 },
    stock: 30,
    spec: 'Kacang Sangrai Halus Renyah & Gurih',
    desc: 'Kue kering legendaris khas rumahan berbahan kacang sangrai halus dan minyak goreng berkualitas, manis gurih dan renyah.',
    image: 'images/kue bimoli.png',
    emoji: '🍪',
    featured: true
  },
  {
    id: 'ku2',
    name: "Kue Minyak Khas Rumahan",
    category: 'kue',
    catLabel: 'Kue Kering & Minyak',
    prices: { '250g': 18000, '500g': 34000, '1Kg': 65000 },
    oldPrices: { '250g': 22000, '500g': 40000, '1Kg': 76000 },
    stock: 25,
    spec: 'Resep Tradisional Empuk & Tidak Seret',
    desc: 'Kue minyak tradisional dengan aroma vanili dan wijen/kacang yang khas, cocok untuk suguhan tamu dan lebaran.',
    image: 'images/kue minyak.png',
    emoji: '🥯',
    featured: false
  },
  {
    id: 'ku3',
    name: "Nastar Selai Nanas Homemade",
    category: 'kue',
    catLabel: 'Kue Kering & Minyak',
    prices: { '250g': 28000, '500g': 54000, '1Kg': 102000 },
    oldPrices: { '250g': 35000, '500g': 65000, '1Kg': 120000 },
    stock: 18,
    spec: 'Butter Margarin Lembut Selai Nanas Madu Asli',
    desc: 'Kue nastar lembut dengan isian selai nanas madu racikan sendiri yang manis asam segar dan tahan lama.',
    image: 'images/nastar selai nanas.png',
    emoji: '🍍',
    featured: false
  },
  {
    id: 'ku4',
    name: "Kue Semprit Susu Renyah",
    category: 'kue',
    catLabel: 'Kue Kering & Minyak',
    prices: { '250g': 19000, '500g': 36000, '1Kg': 68000 },
    oldPrices: { '250g': 24000, '500g': 42000, '1Kg': 80000 },
    stock: 26,
    spec: 'Susu Full Cream & Mentega Awet Tahan Lama',
    desc: 'Kue kering semprit berbentuk bunga yang renyah, wangi mentega susu, kokoh tidak mudah hancur, dan awet disimpan berbulan-bulan.',
    image: 'images/kue semprit.png',
    emoji: '🌼',
    featured: false
  }
];

const STORAGE_KEY = 'warung_jajan_berkah_orders_v1';
const STOCK_STORAGE_KEY = 'warung_jajan_berkah_stocks_v1';
const selectedWeights = {};
PRODUCTS.forEach(p => { selectedWeights[p.id] = '250g'; });

let cart = [];
let selectedCategory = 'all';
let searchQuery = '';
let includeEcoPacking = true;
let selectedPaymentMethod = 'qris';
let transactionHistory = [];
let currentUser = null;

function saveStocksToStorage() {
  try {
    const stockMap = {};
    PRODUCTS.forEach(p => {
      stockMap[p.id] = p.stock;
    });
    localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(stockMap));
  } catch (e) {
    console.warn('Gagal menyimpan stok:', e);
  }
}

function loadStocksFromStorage() {
  try {
    const saved = localStorage.getItem(STOCK_STORAGE_KEY);
    if (saved) {
      const stockMap = JSON.parse(saved);
      PRODUCTS.forEach(p => {
        if (typeof stockMap[p.id] === 'number') {
          p.stock = Math.max(0, stockMap[p.id]);
        }
      });
    }
  } catch (e) {
    console.warn('Gagal memuat stok:', e);
  }
}

function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}

function formatShortDate(dateObj) {
  return dateObj.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function formatFullStamp(dateObj) {
  const timeStr = dateObj.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  return `${formatShortDate(dateObj)}, ${timeStr}`;
}

function getDeliverySchedule(shippingFee) {
  const now = new Date();
  const createdMs = now.getTime();
  if (shippingFee === 0 || shippingFee === 8000) {
    const shipMs = createdMs + (2 * 60 * 60 * 1000);
    const arriveMs = createdMs + (5 * 60 * 60 * 1000);
    return {
      createdMs,
      shipMs,
      arriveMs,
      packDeadlineText: formatFullStamp(new Date(shipMs)),
      etaText: 'Estimasi tiba Hari Ini (2-5 Jam)',
      shipStamp: formatFullStamp(new Date(shipMs)),
      arriveStamp: formatFullStamp(new Date(arriveMs)),
      trackingPrefix: 'TPG-LOC'
    };
  } else if (shippingFee === 15000) {
    const shipMs = createdMs + (4 * 60 * 60 * 1000);
    const arriveMs = createdMs + (24 * 60 * 60 * 1000);
    return {
      createdMs,
      shipMs,
      arriveMs,
      packDeadlineText: formatFullStamp(new Date(shipMs)),
      etaText: `Estimasi tiba ${formatShortDate(new Date(arriveMs))} (1 Hari)`,
      shipStamp: formatFullStamp(new Date(shipMs)),
      arriveStamp: formatFullStamp(new Date(arriveMs)),
      trackingPrefix: 'PLM-KUR'
    };
  } else {
    const shipMs = createdMs + (12 * 60 * 60 * 1000);
    const arriveMs = createdMs + (3 * 24 * 60 * 60 * 1000);
    return {
      createdMs,
      shipMs,
      arriveMs,
      packDeadlineText: formatFullStamp(new Date(shipMs)),
      etaText: `Estimasi tiba ${formatShortDate(new Date(arriveMs))} (2-4 Hari)`,
      shipStamp: formatFullStamp(new Date(shipMs)),
      arriveStamp: formatFullStamp(new Date(arriveMs)),
      trackingPrefix: 'EXP-WJB'
    };
  }
}

function saveOrdersToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactionHistory));
  } catch (e) {
    console.warn('Gagal menyimpan riwayat:', e);
  }
}

function loadOrdersFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) transactionHistory = JSON.parse(saved);
  } catch (e) {
    transactionHistory = [];
  }
}

function syncOrderStatusesWithRealTime() {
  if (transactionHistory.length === 0) return;
  const nowMs = Date.now();
  let changed = false;
  transactionHistory.forEach(tx => {
    if (tx.status === 'diproses' && nowMs >= tx.shipMs) {
      tx.status = 'dikirim';
      tx.timeShipped = tx.shipStamp;
      changed = true;
    }
  });
  if (changed) saveOrdersToStorage();
  updateHistoryUI();
}

window.addEventListener('DOMContentLoaded', () => {
  loadStocksFromStorage();
  loadOrdersFromStorage();
  renderFeaturedProducts();
  renderProducts();
  renderCart();
  updateAuthUI();
  syncOrderStatusesWithRealTime();
  setInterval(syncOrderStatusesWithRealTime, 30000);

  const mainSelect = document.getElementById('shipping-select');
  if (mainSelect) {
    mainSelect.addEventListener('change', function () {
      validateAndApplyShippingZone(this.value, true);
    });
  }

  const addrInput = document.getElementById('buyer-address');
  if (addrInput) {
    addrInput.addEventListener('input', function () {
      autoDetectShippingZone(this.value);
    });
    addrInput.addEventListener('change', function () {
      autoDetectShippingZone(this.value);
    });
  }
});

function switchPage(page, category = null, autoScrollTop = true) {
  const allPages = ['home', 'profile', 'shop', 'order', 'pay', 'contact'];
  allPages.forEach(p => {
    const pageEl = document.getElementById(`page-${p}`);
    const navEl = document.getElementById(`nav-${p}`);
    if (pageEl) pageEl.classList.toggle('hidden', p !== page);
    if (navEl) navEl.classList.toggle('active', p === page);
  });

  if (page === 'shop' && category) {
    const btn = document.getElementById(`btn-cat-${category}`);
    filterCategory(category, btn);
  }

  if (autoScrollTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function goToCart() {
  switchPage('shop', null, false);
  setTimeout(() => {
    const cartEl = document.getElementById('desktop-cart-panel');
    if (cartEl && !cartEl.classList.contains('hidden')) {
      cartEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 80);
}

function toggleMobileMenu(forceState) {
  const menu = document.getElementById('mobile-nav');
  if (!menu) return;
  if (typeof forceState === 'boolean') {
    menu.classList.toggle('hidden', !forceState);
  } else {
    menu.classList.toggle('hidden');
  }
}

function toggleModal(modalId, show) {
  if (modalId === 'history-modal' && show) {
    syncOrderStatusesWithRealTime();
  }
  const el = document.getElementById(modalId);
  if (el) el.classList.toggle('hidden', !show);
}

function openAuthModal(tab = 'login') {
  switchAuthTab(tab);
  toggleModal('auth-modal', true);
}

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('tab-login').classList.toggle('active', isLogin);
  document.getElementById('tab-register').classList.toggle('active', !isLogin);
  document.getElementById('form-login').classList.toggle('hidden', !isLogin);
  document.getElementById('form-register').classList.toggle('hidden', isLogin);
  document.getElementById('auth-modal-title').innerText = isLogin ? 'Masuk Akun Pelanggan' : 'Daftar Akun Baru';
  document.getElementById('auth-modal-sub').innerText = isLogin
    ? 'Simpan alamat pengirimanmu untuk checkout lebih cepat'
    : 'Gabung pelanggan setia Warung Jajan Berkah';
}

function handleLogin(e) {
  e.preventDefault();
  const identity = document.getElementById('login-identity').value.trim();
  if (!identity) return;
  const displayName = identity.includes('@') ? identity.split('@')[0] : identity;
  currentUser = {
    name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
    email: identity
  };
  updateAuthUI();
  toggleModal('auth-modal', false);
  document.getElementById('form-login').reset();
}

function handleRegister(e) {
  e.preventDefault();
  const fullName = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  if (!fullName) return;
  currentUser = { name: fullName, email: email };
  updateAuthUI();
  toggleModal('auth-modal', false);
  document.getElementById('form-register').reset();
  alert(`Selamat datang, ${currentUser.name}! Akun berhasil terdaftar.`);
}

function logoutUser() {
  currentUser = null;
  updateAuthUI();
}

function updateAuthUI() {
  const desktopArea = document.getElementById('auth-header-area');
  const mobileBox = document.getElementById('mobile-auth-box');
  if (!desktopArea) return;

  if (currentUser) {
    desktopArea.innerHTML = `
      <div class="user-pill-logged">
        <span>👤 ${currentUser.name}</span>
        <button type="button" onclick="logoutUser()" class="btn-logout-mini">Keluar</button>
      </div>
    `;
    if (mobileBox) {
      mobileBox.innerHTML = `
        <div style="display: flex; justify-content:space-between; align-items:center; background:#fef3c7; padding:0.6rem 0.9rem; border-radius:0.65rem; font-size:0.82rem; font-weight:700; color:#2a1205;">
          <span>👤 Halo, ${currentUser.name}</span>
          <button type="button" onclick="logoutUser(); toggleMobileMenu(false)" class="btn-logout-mini">Keluar</button>
        </div>
      `;
    }
  } else {
    desktopArea.innerHTML = `
      <button type="button" onclick="openAuthModal('login')" class="btn-auth-header header-auth-btn">
        <span class="auth-btn-text">Masuk / Daftar</span>
      </button>
    `;
    if (mobileBox) {
      mobileBox.innerHTML = `
        <button type="button" onclick="openAuthModal('login'); toggleMobileMenu(false)" class="btn-mobile-auth">
          Masuk / Daftar Akun
        </button>
      `;
    }
  }
}

function selectProductWeight(productId, weight, event) {
  if (event) event.stopPropagation();
  const prevWeight = selectedWeights[productId] || '250g';
  selectedWeights[productId] = weight;

  const product = PRODUCTS.find(p => p.id === productId);
  if (product && prevWeight !== weight) {
    const oldCartItemId = `${productId}_${prevWeight}`;
    const newCartItemId = `${productId}_${weight}`;
    const oldIdx = cart.findIndex(item => item.cartItemId === oldCartItemId);

    if (oldIdx !== -1) {
      const targetIdx = cart.findIndex(item => item.cartItemId === newCartItemId);
      if (targetIdx !== -1) {
        cart[targetIdx].quantity += cart[oldIdx].quantity;
        cart.splice(oldIdx, 1);
      } else {
        cart[oldIdx].cartItemId = newCartItemId;
        cart[oldIdx].weight = weight;
        cart[oldIdx].price = product.prices[weight];
      }
      renderCart();
      updateModalGrandTotal();
    }
  }

  renderProducts();
  renderFeaturedProducts();

  const detailModal = document.getElementById('product-detail-modal');
  if (detailModal && !detailModal.classList.contains('hidden')) {
    openProductDetail(productId);
  }
}

function filterCategory(cat, btnElement) {
  selectedCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');
  renderProducts();
}

function handleSearch(query) {
  searchQuery = query.toLowerCase().trim();
  renderProducts();
}

function createProductCardHTML(product) {
  const activeWeight = selectedWeights[product.id] || '250g';
  const currentPrice = product.prices[activeWeight];
  const currentOldPrice = product.oldPrices[activeWeight];
  const totalInCart = cart
    .filter(item => item.productId === product.id)
    .reduce((sum, item) => sum + item.quantity, 0);
  const isOutOfStock = product.stock <= 0;

  return `
    <article class="prod-card ${totalInCart > 0 ? 'in-cart' : ''}">
      <div class="prod-top-badges">
        <span class="badge-stock" style="${isOutOfStock ? 'background:#fee2e2; color:#b91c1c;' : ''}">
          ${isOutOfStock ? 'Stok Habis' : `Stok: ${product.stock}`}
        </span>
        ${totalInCart > 0 ? `<span class="prod-qty-pill">${totalInCart} di keranjang</span>` : ''}
      </div>
      <div>
        <div class="prod-img-wrap" onclick="openProductDetail('${product.id}')" style="padding:0; overflow:hidden;">
          <img
            src="${product.image}"
            alt="${product.name}"
            style="width:100%; height:100%; object-fit:cover; display:block;"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';"
          />
          <span class="prod-emoji-art" style="display:none;">${product.emoji}</span>
        </div>
        <span class="prod-cat-tag">${product.catLabel}</span>
        <h3 class="prod-title" onclick="openProductDetail('${product.id}')">${product.name}</h3>
        <p class="prod-meta">${product.spec}</p>
        <div class="weight-selector">
          ${['250g', '500g', '1Kg'].map(w => `
            <button type="button"
              onclick="selectProductWeight('${product.id}', '${w}', event)"
              class="weight-btn ${activeWeight === w ? 'active' : ''}">
              ${w}
            </button>
          `).join('')}
        </div>
      </div>
      <div class="prod-bottom">
        <div class="price-block">
          <span class="price-old">${formatIDR(currentOldPrice)}</span>
          <span class="price-now">${formatIDR(currentPrice)}</span>
        </div>
        <button type="button" onclick="addToCart('${product.id}')" class="btn-add-cta" ${isOutOfStock ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
          ${isOutOfStock ? 'Habis' : '+ Keranjang'}
        </button>
      </div>
    </article>
  `;
}

function renderFeaturedProducts() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const featured = PRODUCTS.filter(p => p.featured);
  grid.innerHTML = featured.map(p => createProductCardHTML(p)).join('');
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const emptyBox = document.getElementById('empty-search');
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery) ||
      p.spec.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (emptyBox) emptyBox.classList.toggle('hidden', filtered.length > 0);
  grid.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
}

function openProductDetail(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;
  const activeWeight = selectedWeights[p.id] || '250g';
  const price = p.prices[activeWeight];
  const oldPrice = p.oldPrices[activeWeight];
  const content = document.getElementById('detail-modal-content');
  const isOutOfStock = p.stock <= 0;

  content.innerHTML = `
    <div class="detail-img-box" style="padding:0; overflow:hidden;">
      <img
        src="${p.image}"
        alt="${p.name}"
        style="width:100%; height:100%; object-fit:cover; display:block;"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';"
      />
      <span style="display:none;">${p.emoji}</span>
    </div>
    <div>
      <span class="eyebrow">${p.catLabel}</span>
      <h3 style="font-size:1.15rem; font-weight:800; margin-bottom:0.4rem;">${p.name}</h3>
      <div style="display: flex; align-items: baseline; gap:0.6rem; margin-bottom:0.6rem;">
        <strong style="font-size:1.25rem; color:#431d09;">${formatIDR(price)}</strong>
        <span style="font-size:0.8rem; color:#a8a29e; text-decoration:line-through;">${formatIDR(oldPrice)}</span>
      </div>
      <p style="font-size:0.8rem; color:#44403c; margin-bottom:0.75rem;">${p.desc}</p>
      <label style="display:block; font-size:0.72rem; font-weight:800; margin-bottom:0.35rem; color:#2a1205;">Pilih Ukuran Kemasan:</label>
      <div class="weight-selector" style="margin-bottom:0.75rem;">
        ${['250g', '500g', '1Kg'].map(w => `
          <button type="button"
            onclick="selectProductWeight('${p.id}', '${w}', event)"
            class="weight-btn ${activeWeight === w ? 'active' : ''}" style="padding:0.45rem;">
            ${w} (${formatIDR(p.prices[w])})
          </button>
        `).join('')}
      </div>
      <div class="spec-table">
        <div><span>Komposisi</span><strong>${p.spec}</strong></div>
        <div><span>Kemasan Dipilih</span><strong>Pouch / Toples ${activeWeight}</strong></div>
        <div><span>Ketersediaan</span><strong style="color:${isOutOfStock ? '#b91c1c' : '#15803d'};">${isOutOfStock ? 'Stok Habis' : `Ready Stock (${p.stock} pack)`}</strong></div>
      </div>
      <button type="button" onclick="addToCart('${p.id}'); toggleModal('product-detail-modal', false);" class="btn-modal-primary" ${isOutOfStock ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
        ${isOutOfStock ? 'Stok Habis' : `+ Tambah (${activeWeight}) ke Keranjang`}
      </button>
    </div>
  `;
  toggleModal('product-detail-modal', true);
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const totalProductInCart = cart
    .filter(item => item.productId === productId)
    .reduce((sum, item) => sum + item.quantity, 0);

  if (product.stock <= 0 || totalProductInCart >= product.stock) {
    alert(`Maaf, stok ${product.name} hanya tersisa ${product.stock} pack.`);
    return;
  }

  const weight = selectedWeights[productId] || '250g';
  const unitPrice = product.prices[weight];
  const cartItemId = `${productId}_${weight}`;
  const existing = cart.find(item => item.cartItemId === cartItemId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      cartItemId,
      productId: product.id,
      name: product.name,
      weight: weight,
      price: unitPrice,
      image: product.image,
      emoji: product.emoji,
      quantity: 1
    });
  }

  renderCart();
  renderProducts();
  renderFeaturedProducts();

  const pageShop = document.getElementById('page-shop');
  if (pageShop && pageShop.classList.contains('hidden')) {
    switchPage('shop', null, false);
    setTimeout(() => {
      const cartEl = document.getElementById('desktop-cart-panel');
      if (cartEl && window.innerWidth < 1024) {
        cartEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  }
}

function updateQuantity(cartItemId, delta) {
  const item = cart.find(i => i.cartItemId === cartItemId);
  if (item) {
    if (delta > 0) {
      const product = PRODUCTS.find(p => p.id === item.productId);
      const totalProductInCart = cart
        .filter(i => i.productId === item.productId)
        .reduce((sum, i) => sum + i.quantity, 0);
      if (product && totalProductInCart >= product.stock) {
        alert(`Stok ${product.name} maksimal ${product.stock} pack.`);
        return;
      }
    }
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.cartItemId !== cartItemId);
    }
  }
  renderCart();
  renderProducts();
  renderFeaturedProducts();
}

function clearCart() {
  cart = [];
  renderCart();
  renderProducts();
  renderFeaturedProducts();
}

function toggleEcoPacking() {
  includeEcoPacking = document.getElementById('eco-pack-checkbox').checked;
  renderCart();
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const discountAmount = totalItemCount >= 3 ? Math.round(subtotal * 0.10) : 0;

  const shippingSelect = document.getElementById('shipping-select');
  const shippingFee = (shippingSelect && cart.length > 0) ? parseInt(shippingSelect.value, 10) : 0;
  const packingFee = (includeEcoPacking && cart.length > 0) ? 2000 : 0;
  const taxableSubtotal = Math.max(0, subtotal - discountAmount);
  const taxFee = cart.length > 0 ? 1000 : 0;
  const grandTotal = taxableSubtotal + shippingFee + packingFee + taxFee;

  return {
    subtotal,
    totalItemCount,
    discountAmount,
    shippingFee,
    packingFee,
    taxFee,
    grandTotal
  };
}

function renderCart() {
  const cartPanel = document.getElementById('desktop-cart-panel');
  const catalogSection = document.getElementById('catalog-section');
  const container = document.getElementById('cart-items-container');
  const checkoutBtn = document.getElementById('checkout-btn');
  const headerBadge = document.getElementById('header-cart-badge');
  const mobileFloatingCart = document.getElementById('mobile-floating-cart');

  const totals = calculateTotals();
  if (headerBadge) headerBadge.innerText = totals.totalItemCount;

  if (cart.length === 0) {
    if (cartPanel) cartPanel.classList.add('hidden');
    if (catalogSection) catalogSection.classList.remove('with-cart');
    if (mobileFloatingCart) mobileFloatingCart.classList.add('hidden');
  } else {
    if (cartPanel) cartPanel.classList.remove('hidden');
    if (catalogSection) catalogSection.classList.add('with-cart');
    if (mobileFloatingCart) mobileFloatingCart.classList.remove('hidden');
  }

  const mfcCount = document.getElementById('mfc-count');
  const mfcTotal = document.getElementById('mfc-total');
  if (mfcCount) mfcCount.innerText = `${totals.totalItemCount} Item`;
  if (mfcTotal) mfcTotal.innerText = formatIDR(totals.grandTotal);

  const cartCountLabel = document.getElementById('cart-count-label');
  if (cartCountLabel) cartCountLabel.innerText = `${totals.totalItemCount} bungkus/toples`;

  const promoText = document.getElementById('promo-progress-text');
  if (promoText) {
    if (totals.totalItemCount >= 3) {
      promoText.innerHTML = `🎉 <b>Selamat!</b> Kamu mendapat <b>Diskon 10% (${formatIDR(totals.discountAmount)})</b>.`;
    } else {
      const sisa = 3 - totals.totalItemCount;
      promoText.innerHTML = `Tambah <b>${sisa} item lagi</b> untuk aktifkan <b>Diskon 10%</b>!`;
    }
  }

  if (container) {
    container.innerHTML = cart.map(item => `
      <div class="cart-row">
        <div class="cart-item-left">
          <div class="cart-thumb" style="padding:0; overflow:hidden;">
            <img
              src="${item.image}"
              alt="${item.name}"
              style="width:100%; height:100%; object-fit:cover; display:block;"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';"
            />
            <span style="display:none;">${item.emoji}</span>
          </div>
          <div style="min-width:0;">
            <h4 class="cart-name">${item.name}</h4>
            <span class="cart-weight-tag">Kemasan: ${item.weight}</span>
            <p class="cart-unit">${formatIDR(item.price)}</p>
          </div>
        </div>
        <div class="qty-box">
          <button type="button" onclick="updateQuantity('${item.cartItemId}', -1)" class="qty-btn">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button type="button" onclick="updateQuantity('${item.cartItemId}', 1)" class="qty-btn plus">+</button>
        </div>
      </div>
    `).join('');
  }

  const discountRow = document.getElementById('summary-discount-row');
  if (discountRow) {
    if (totals.discountAmount > 0) {
      discountRow.classList.remove('hidden');
      document.getElementById('summary-discount').innerText = `-${formatIDR(totals.discountAmount)}`;
    } else {
      discountRow.classList.add('hidden');
    }
  }

  const elSub = document.getElementById('summary-subtotal');
  const elShip = document.getElementById('summary-shipping');
  const elPack = document.getElementById('summary-packing');
  const elTax = document.getElementById('summary-tax');
  const elGrand = document.getElementById('summary-grandtotal');

  if (elSub) elSub.innerText = formatIDR(totals.subtotal);
  if (elShip) elShip.innerText = totals.shippingFee === 0 ? 'Gratis' : formatIDR(totals.shippingFee);
  if (elPack) elPack.innerText = formatIDR(totals.packingFee);
  if (elTax) elTax.innerText = formatIDR(totals.taxFee);
  if (elGrand) elGrand.innerText = formatIDR(totals.grandTotal);
  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
}

/* =========================================================
   TAMPILAN METODE CASH / COD (BAYAR SAAT PAKET TIBA)
   ========================================================= */
function updateCashViewInfo() {
  const cashView = document.getElementById('pay-view-cash');
  if (!cashView) return;

  const { grandTotal } = calculateTotals();
  cashView.innerHTML = `
    <div style="font-size:1.75rem; margin-bottom:0.35rem;">🛵</div>
    <h4>Cash on Delivery (Bayar di Tempat)</h4>
    <p style="font-size:0.75rem; color:#475569; margin-top:0.25rem;">
      Tidak perlu membayar sekarang. Siapkan uang tunai sebesar <b>${formatIDR(grandTotal)}</b> dan bayarkan langsung ke <b>kurir</b> saat paket tiba di alamat tujuan atau di <b>kasir Warung Jajan Berkah Tapango</b>.
    </p>
  `;
}

function openPaymentModal() {
  if (cart.length === 0) return;

  const guestForm = document.querySelector('#payment-modal .guest-form');
  const mainSelect = document.getElementById('shipping-select');
  if (guestForm && mainSelect) {
    let modalSelect = document.getElementById('modal-shipping-select');
    if (!modalSelect) {
      modalSelect = document.createElement('select');
      modalSelect.id = 'modal-shipping-select';
      modalSelect.className = 'select-field';
      modalSelect.innerHTML = mainSelect.innerHTML;
      modalSelect.onchange = function () {
        syncShippingFromModal(this.value);
      };
      guestForm.appendChild(modalSelect);
    }
    modalSelect.value = mainSelect.value;
  }

  const buyerInput = document.getElementById('buyer-name');
  const modeLabel = document.getElementById('checkout-mode-label');
  if (currentUser) {
    buyerInput.value = currentUser.name;
    modeLabel.innerText = `Member Checkout — Masuk sebagai ${currentUser.name}`;
  } else {
    buyerInput.value = '';
    modeLabel.innerText = 'Guest Checkout — Tanpa perlu daftar akun';
  }

  const addrInput = document.getElementById('buyer-address');
  if (addrInput && addrInput.value.trim() !== '') {
    autoDetectShippingZone(addrInput.value);
  }

  const totals = calculateTotals();
  document.getElementById('modal-grand-total').innerText = formatIDR(totals.grandTotal);
  updateCashViewInfo();

  toggleModal('payment-modal', true);
  selectPaymentMethod('qris');
}

function selectPaymentMethod(method) {
  selectedPaymentMethod = method;
  ['qris', 'va', 'cash'].forEach(m => {
    document.getElementById(`pay-btn-${m}`).classList.toggle('active', m === method);
    document.getElementById(`pay-view-${m}`).classList.toggle('hidden', m !== method);
  });
  if (method === 'cash') {
    updateCashViewInfo();
  }
  const confirmBtn = document.getElementById('btn-confirm-order');
  if (confirmBtn) {
    confirmBtn.innerText = method === 'cash' ? 'Buat Pesanan COD ✓' : 'Konfirmasi & Bayar ✓';
  }
}

function processFinalPayment() {
  const defaultName = currentUser ? currentUser.name : 'Pelanggan Tapango';
  const buyerName = document.getElementById('buyer-name').value.trim() || defaultName;
  const buyerAddress = document.getElementById('buyer-address').value.trim() || 'Kec. Tapango, Kab. Polewali Mandar';

  autoDetectShippingZone(buyerAddress);

  const totals = calculateTotals();
  const isCash = selectedPaymentMethod === 'cash';

  // Kurangi stok masing-masing produk sesuai jumlah yang dipesan & simpan ke localStorage
  cart.forEach(cartItem => {
    const prod = PRODUCTS.find(p => p.id === cartItem.productId);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - cartItem.quantity);
    }
  });
  saveStocksToStorage();

  const txId = 'WJB-' + Math.floor(100000 + Math.random() * 900000);
  const now = new Date();
  const txDate = now.toLocaleString('id-ID');

  const shippingSelect = document.getElementById('shipping-select');
  const courierLabel = shippingSelect
    ? shippingSelect.options[shippingSelect.selectedIndex].text.split('(+')[0].trim()
    : 'Ambil di Warung Tapango';

  const schedule = getDeliverySchedule(totals.shippingFee);
  const trackingCode = `${schedule.trackingPrefix}-${Math.floor(10000000 + Math.random() * 90000000)}`;

  const newTx = {
    id: txId,
    trackingCode: trackingCode,
    date: txDate,
    createdMs: schedule.createdMs,
    shipMs: schedule.shipMs,
    arriveMs: schedule.arriveMs,
    timeCreated: formatFullStamp(now),
    packDeadlineText: schedule.packDeadlineText,
    shipStamp: schedule.shipStamp,
    arriveStamp: schedule.arriveStamp,
    timeShipped: null,
    timeCompleted: null,
    etaText: schedule.etaText,
    buyer: buyerName,
    address: buyerAddress,
    courier: courierLabel,
    itemsSummary: cart.map(i => `${i.name} [${i.weight}] (${i.quantity}x)`).join(', '),
    total: totals.grandTotal,
    method: selectedPaymentMethod,
    itemsCount: totals.totalItemCount,
    status: 'diproses'
  };

  transactionHistory.unshift(newTx);
  saveOrdersToStorage();
  updateHistoryUI();

  document.getElementById('receipt-heading-title').innerText = isCash
    ? 'Nota Pesanan COD Berhasil Dibuat!'
    : 'Pesanan Berhasil Dibayar!';
  document.getElementById('receipt-id').innerText = `ID: ${txId}`;
  document.getElementById('receipt-date').innerText = `Tgl: ${txDate}`;
  document.getElementById('receipt-buyer').innerText = `Pelanggan: ${buyerName}`;
  document.getElementById('receipt-subtotal').innerText = formatIDR(totals.subtotal);

  const rcptDiscountRow = document.getElementById('receipt-discount-row');
  if (totals.discountAmount > 0) {
    document.getElementById('receipt-discount').innerText = `-${formatIDR(totals.discountAmount)}`;
    rcptDiscountRow.classList.remove('hidden');
  } else {
    rcptDiscountRow.classList.add('hidden');
  }

  document.getElementById('receipt-shipping').innerText = totals.shippingFee === 0 ? 'Gratis' : formatIDR(totals.shippingFee);
  document.getElementById('receipt-packing').innerText = formatIDR(totals.packingFee);
  document.getElementById('receipt-tax').innerText = formatIDR(totals.taxFee);
  document.getElementById('receipt-total-label').innerText = isCash ? 'TAGIHAN COD:' : 'TOTAL BAYAR:';
  document.getElementById('receipt-total').innerText = formatIDR(totals.grandTotal);
  document.getElementById('receipt-method').innerText = isCash ? 'CASH / COD' : selectedPaymentMethod;
  document.getElementById('receipt-pay-status').innerText = isCash ? 'BAYAR DI TEMPAT (BELUM LUNAS)' : 'LUNAS';

  const existingCashRows = document.getElementById('receipt-cash-change-rows');
  if (existingCashRows) existingCashRows.remove();

  document.getElementById('receipt-items-list').innerHTML = cart.map(item => `
    <div style="display: flex; justify-content:space-between; font-size:11px; margin-bottom:0.25rem;">
      <span>${item.name} (${item.weight}) x${item.quantity}</span>
      <strong>${formatIDR(item.price * item.quantity)}</strong>
    </div>
  `).join('');

  toggleModal('payment-modal', false);
  toggleModal('receipt-modal', true);
  clearCart();
}

function confirmOrderReceived(txId) {
  const tx = transactionHistory.find(t => t.id === txId);
  if (!tx || tx.status !== 'dikirim') return;
  tx.status = 'selesai';
  tx.timeCompleted = formatFullStamp(new Date());
  saveOrdersToStorage();
  updateHistoryUI();
}

function updateHistoryUI() {
  const badge = document.getElementById('history-badge');
  const container = document.getElementById('history-list-container');
  if (!badge || !container) return;

  if (transactionHistory.length > 0) {
    badge.innerText = transactionHistory.length;
    badge.classList.remove('hidden');
    container.innerHTML = transactionHistory.map(tx => {
      const isDiproses = tx.status === 'diproses';
      const isDikirim = tx.status === 'dikirim';
      const isSelesai = tx.status === 'selesai';
      const isCash = tx.method === 'cash';

      const badgeHTML = isDiproses
        ? `<span class="exp-badge diproses">📦 Sedang Dikemas</span>`
        : isDikirim
          ? `<span class="exp-badge dikirim">🛵 Dalam Pengantaran</span>`
          : `<span class="exp-badge selesai">✓ Pesanan Selesai</span>`;

      const step1State = isDiproses ? 'current active-step' : 'done active-step';
      const step2State = isDikirim ? 'current active-step' : (isSelesai ? 'done active-step' : '');
      const step3State = isSelesai ? 'done' : '';

      const step1Title = isCash
        ? `1. Pesanan Diterima & Dikemas (${tx.timeCreated} WITA)`
        : `1. Pembayaran Lunas & Dikemas (${tx.timeCreated} WITA)`;

      const step1Desc = isCash
        ? `Pesanan COD dikonfirmasi. Dapur Warung Jajan Berkah sedang menimbang & mengemas pesanan sebelum <b>${tx.packDeadlineText} WITA</b>.`
        : `Pembayaran via ${tx.method.toUpperCase()} terverifikasi. Jajanan sedang dikemas fresh sebelum <b>${tx.packDeadlineText} WITA</b>.`;

      const step2Title = `2. Diantar via ${tx.courier} ${tx.timeShipped ? `(${tx.timeShipped} WITA)` : ''}`;
      const step2Desc = isDiproses
        ? `Paket sedang dikemas rapi. Akan diserahkan ke kurir maksimal <b>${tx.packDeadlineText} WITA</b>.`
        : `No. Resi: <b>${tx.trackingCode}</b> — Paket dalam perjalanan ke tujuan (${tx.etaText}).`;

      const step3Title = `3. Tiba di Tujuan & Selesai ${tx.timeCompleted ? `(${tx.timeCompleted} WITA)` : ''}`;
      const step3Desc = isSelesai
        ? `Pesanan telah diterima & dibayar lunas. Terima kasih sudah belanja di Warung Jajan Berkah!`
        : (isCash
            ? `Bayar tunai <b>${formatIDR(tx.total)}</b> saat paket tiba, lalu klik tombol "Pesanan Diterima".`
            : `Tombol "Pesanan Diterima" akan aktif setelah paket masuk status Dalam Pengantaran.`);

      const actionHTML = isDiproses
        ? `<span style="font-size:0.72rem; font-weight:700; color:#b45309;">⏳ Sedang Dikemas</span>`
        : isDikirim
          ? `<button type="button" onclick="confirmOrderReceived('${tx.id}')" class="btn-exp-action">${isCash ? 'Bayar & Terima Paket ✓' : 'Pesanan Diterima ✓'}</button>`
          : `<span style="font-size:0.72rem; font-weight:800; color:#15803d;">✓ Transaksi Tuntas</span>`;

      const paymentLabel = isCash
        ? (isSelesai ? 'Total Lunas (COD)' : 'Tagihan Bayar di Tempat (COD)')
        : `Total Lunas (${tx.method.toUpperCase()})`;

      return `
        <div class="expedition-card">
          <div class="exp-header">
            <div>
              <span class="exp-code-tag">ORDER #${tx.id}</span>
              <div class="exp-buyer">${tx.buyer}</div>
              <div class="exp-meta">${tx.courier} • <b style="color:#b45309;">${tx.etaText}</b></div>
            </div>
            ${badgeHTML}
          </div>
          <div class="exp-items-summary">
            <div><strong>Jajanan:</strong> ${tx.itemsSummary}</div>
            <div><strong>Tujuan:</strong> ${tx.address}</div>
          </div>
          <div class="exp-timeline">
            <div class="exp-step ${step1State}">
              <div class="exp-step-icon">${isDiproses ? '1' : '✓'}</div>
              <div class="exp-step-title">${step1Title}</div>
              <div class="exp-step-desc">${step1Desc}</div>
            </div>
            <div class="exp-step ${step2State}">
              <div class="exp-step-icon">${isSelesai ? '✓' : (isDikirim ? '🛵' : '2')}</div>
              <div class="exp-step-title">${step2Title}</div>
              <div class="exp-step-desc">${step2Desc}</div>
            </div>
            <div class="exp-step ${step3State}">
              <div class="exp-step-icon">${isSelesai ? '✓' : '3'}</div>
              <div class="exp-step-title">${step3Title}</div>
              <div class="exp-step-desc">${step3Desc}</div>
            </div>
          </div>
          <div class="exp-footer">
            <div class="exp-total-box">
              <span>${paymentLabel}</span>
              <strong>${formatIDR(tx.total)}</strong>
            </div>
            ${actionHTML}
          </div>
        </div>
      `;
    }).join('');
  }
}

/* =========================================================
   DETEKSI & PENGUNCIAN ZONA ONGKIR KETAT SESUAI ALAMAT
   ========================================================= */
function detectZoneFromAddress(addressText) {
  const text = (addressText || '').toLowerCase();
  if (text.includes('tapango') || text.includes('wonomulyo')) {
    return { value: "8000", label: "Zona 1: Kec. Tapango & Wonomulyo (+Rp 8.000)" };
  }
  if (
    text.includes('campalagian') ||
    text.includes('polewali') ||
    text.includes('polman') ||
    text.includes('matakali') ||
    text.includes('tinambung') ||
    text.includes('luyo') ||
    text.includes('mapilli') ||
    text.includes('balanipa') ||
    text.includes('tubbi') ||
    text.includes('allu') ||
    text.includes('limboro') ||
    text.includes('anreapi') ||
    text.includes('bulo') ||
    text.includes('tutar')
  ) {
    return { value: "15000", label: "Zona 2: Polewali / Campalagian / Matakali (+Rp 15.000)" };
  }
  if (
    text.includes('majene') ||
    text.includes('mamuju') ||
    text.includes('pinrang') ||
    text.includes('parepare') ||
    text.includes('mamasa')
  ) {
    return { value: "25000", label: "Zona 3: Luar Kab. Polman (+Rp 25.000)" };
  }
  if (
    text.includes('makassar') ||
    text.includes('jakarta') ||
    text.includes('surabaya') ||
    text.includes('kalimantan') ||
    text.includes('jawa')
  ) {
    return { value: "38000", label: "Zona 4: Luar Provinsi / Nasional (+Rp 38.000)" };
  }
  return null;
}

function validateAndApplyShippingZone(zoneValue, showAlert = true) {
  const mainSelect = document.getElementById('shipping-select');
  const modalSelect = document.getElementById('modal-shipping-select');
  const addrInput = document.getElementById('buyer-address');
  const detected = addrInput ? detectZoneFromAddress(addrInput.value) : null;

  if (detected && zoneValue !== "0" && zoneValue !== detected.value) {
    if (showAlert) {
      alert(`Alamat tujuan terdeteksi di wilayah ${detected.label}. Zona pengiriman otomatis dikunci sesuai alamat tujuan.`);
    }
    zoneValue = detected.value;
  }

  if (mainSelect) mainSelect.value = zoneValue;
  if (modalSelect) modalSelect.value = zoneValue;
  renderCart();
  updateModalGrandTotal();
}

function syncShippingFromModal(zoneValue) {
  validateAndApplyShippingZone(zoneValue, true);
}

function autoDetectShippingZone(addressText) {
  const mainSelect = document.getElementById('shipping-select');
  const modalSelect = document.getElementById('modal-shipping-select');
  if (!mainSelect) return;

  const detected = detectZoneFromAddress(addressText);
  if (detected) {
    const targetZone = mainSelect.value === "0" ? "0" : detected.value;
    if (mainSelect.value !== targetZone || (modalSelect && modalSelect.value !== targetZone)) {
      mainSelect.value = targetZone;
      if (modalSelect) modalSelect.value = targetZone;
      renderCart();
      updateModalGrandTotal();
    }
  }
}

function updateModalGrandTotal() {
  const grandTotalText = document.getElementById('summary-grandtotal')?.innerText;
  const modalTotalEl = document.getElementById('modal-grand-total');
  if (grandTotalText && modalTotalEl) {
    modalTotalEl.innerText = grandTotalText;
  }
  updateCashViewInfo();
}