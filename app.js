const STORAGE_KEYS = {
  cart: "cce_cart_v1",
  auth: "cce_auth_v1",
  ageAccepted: "cce_age_18_accepted_v1",
  lastDelivery: "cce_last_delivery_order_v1",
  androidDismissed: "cce_android_install_dismissed_v1",
  iosDismissed: "cce_ios_install_dismissed_v1"
};

let state = {
  category: "All Items",
  search: "",
  bannerIndex: 0,
  cart: {},
  auth: null,
  contactMethod: "Text (WhatsApp)",
  ageAccepted: false
};

let bannerTimer = null;
let deferredAndroidPrompt = null;

function loadSavedState() {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
    if (savedCart) state.cart = JSON.parse(savedCart) || {};
  } catch (_) {
    state.cart = {};
  }

  try {
    const savedAuth = localStorage.getItem(STORAGE_KEYS.auth);
    if (savedAuth) state.auth = JSON.parse(savedAuth) || null;
  } catch (_) {
    state.auth = null;
  }

  try {
    state.ageAccepted = localStorage.getItem(STORAGE_KEYS.ageAccepted) === "true";
  } catch (_) {
    state.ageAccepted = false;
  }
}

function saveCartToBrowser() {
  try {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
  } catch (_) {}
}

function saveAuthToBrowser() {
  try {
    if (state.auth) {
      localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(state.auth));
    } else {
      localStorage.removeItem(STORAGE_KEYS.auth);
    }
  } catch (_) {}
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* 18+ Cookie-Style Banner */
function initAgeGate() {
  const banner = document.getElementById("ageCookieBanner");
  const acceptBtn = document.getElementById("acceptAgeBtn");
  const declineBtn = document.getElementById("declineAgeBtn");

  if (!state.ageAccepted && banner) {
    banner.classList.add("show");
  }

  acceptBtn?.addEventListener("click", () => {
    state.ageAccepted = true;
    try {
      localStorage.setItem(STORAGE_KEYS.ageAccepted, "true");
    } catch (_) {}
    banner?.classList.remove("show");
    showToast("18+ verified for CAMPUS CARE EXPRESS");
  });

  declineBtn?.addEventListener("click", () => {
    showToast("You must confirm you are 18+ to shop here.");
  });
}

/* Android Install Prompt + iPhone Add to Home Screen Notification */
function isIosSafariBrowser() {
  const ua = window.navigator.userAgent.toLowerCase();
  const isIos = /iphone|ipad|ipod/.test(ua);
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  return isIos && !isStandalone;
}

function initMobileInstallPrompts() {
  const androidBanner = document.getElementById("androidInstallBanner");
  const androidInstallBtn = document.getElementById("androidInstallBtn");
  const androidDismissBtn = document.getElementById("androidDismissBtn");

  const iosBanner = document.getElementById("iosInstallBanner");
  const iosDismissBtn = document.getElementById("iosDismissBtn");

  let androidDismissed = false;
  let iosDismissed = false;
  try {
    androidDismissed = localStorage.getItem(STORAGE_KEYS.androidDismissed) === "true";
    iosDismissed = localStorage.getItem(STORAGE_KEYS.iosDismissed) === "true";
  } catch (_) {}

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredAndroidPrompt = e;
    if (!androidDismissed && androidBanner) {
      androidBanner.classList.add("show");
    }
  });

  androidInstallBtn?.addEventListener("click", async () => {
    if (!deferredAndroidPrompt) return;
    deferredAndroidPrompt.prompt();
    const choice = await deferredAndroidPrompt.userChoice;
    deferredAndroidPrompt = null;
    androidBanner?.classList.remove("show");
    if (choice.outcome === "accepted") {
      showToast("CAMPUS CARE EXPRESS installed");
    }
  });

  androidDismissBtn?.addEventListener("click", () => {
    androidBanner?.classList.remove("show");
    try {
      localStorage.setItem(STORAGE_KEYS.androidDismissed, "true");
    } catch (_) {}
  });

  if (isIosSafariBrowser() && !iosDismissed && iosBanner) {
    setTimeout(() => {
      iosBanner.classList.add("show");
    }, 1500);
  }

  iosDismissBtn?.addEventListener("click", () => {
    iosBanner?.classList.remove("show");
    try {
      localStorage.setItem(STORAGE_KEYS.iosDismissed, "true");
    } catch (_) {}
  });

  window.addEventListener("appinstalled", () => {
    androidBanner?.classList.remove("show");
    iosBanner?.classList.remove("show");
    deferredAndroidPrompt = null;
  });
}

/* 3 Swinging / Rotational Banners */
function renderBanners() {
  const stage = document.getElementById("bannerStage");
  const dotsWrap = document.getElementById("bannerDots");
  if (!stage || !dotsWrap) return;

  stage.innerHTML = BANNERS.map(
    (b, idx) => `
      <div class="banner-slide ${idx === state.bannerIndex ? "active" : ""}" data-index="${idx}">
        <img src="${b.image}" alt="${b.title}" class="banner-bg-img" onerror="this.style.display='none'" />
        <div class="banner-scrim"></div>
        <div class="banner-content">
          <span class="banner-tag">${b.badge}</span>
          <h1 class="banner-title">${b.title}</h1>
          <p class="banner-sub">${b.subtitle}</p>
          <button type="button" class="banner-cta" onclick="scrollToCatalog()">${b.cta}</button>
        </div>
      </div>
    `
  ).join("");

  dotsWrap.innerHTML = BANNERS.map(
    (_, idx) => `
      <button
        type="button"
        class="banner-dot ${idx === state.bannerIndex ? "active" : ""}"
        aria-label="Go to banner ${idx + 1}"
        onclick="goToBanner(${idx})"
      ></button>
    `
  ).join("");
}

function goToBanner(idx) {
  state.bannerIndex = (idx + BANNERS.length) % BANNERS.length;
  renderBanners();
  restartBannerTimer();
}

function nextBanner() {
  goToBanner(state.bannerIndex + 1);
}

function prevBanner() {
  goToBanner(state.bannerIndex - 1);
}

function restartBannerTimer() {
  clearInterval(bannerTimer);
  bannerTimer = setInterval(nextBanner, 4500);
}

function scrollToCatalog() {
  document.getElementById("catalogSection")?.scrollIntoView({ behavior: "smooth" });
}

/* Categories & Drawer Navigation */
function renderCategories() {
  const tabsEl = document.getElementById("categoryTabs");
  const drawerListEl = document.getElementById("drawerCategoryList");

  if (tabsEl) {
    tabsEl.innerHTML = CATEGORIES.map((cat) => {
      const active = cat === state.category ? "active" : "";
      return `<button type="button" class="cat-tab ${active}" onclick="selectCategory('${cat.replace(/'/g, "\\'")}')">${cat}</button>`;
    }).join("");
  }

  if (drawerListEl) {
    drawerListEl.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat === "All Items"
          ? PRODUCTS.length
          : PRODUCTS.filter((p) => p.category === cat).length;
      const active = cat === state.category ? "active" : "";
      return `
        <button type="button" class="drawer-cat-btn ${active}" onclick="selectCategory('${cat.replace(/'/g, "\\'")}', true)">
          <span>${cat}</span>
          <span>${count}</span>
        </button>
      `;
    }).join("");
  }
}

function selectCategory(cat, closeDrawerAfter = false) {
  state.category = cat;
  renderCategories();
  renderProducts();
  if (closeDrawerAfter) {
    toggleLeftDrawer(false);
    scrollToCatalog();
  }
}

/* Products Grid */
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  return PRODUCTS.filter((item) => {
    const matchesCat = state.category === "All Items" || item.category === state.category;
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const meta = document.getElementById("catalogMeta");
  if (!grid) return;

  const list = getFilteredProducts();
  if (meta) {
    meta.textContent = `${list.length} item${list.length === 1 ? "" : "s"} in ${state.category}`;
  }

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <p style="font-weight:800;margin-bottom:8px;">No matching items found</p>
        <button type="button" class="add-btn" onclick="resetFilters()">Show All 45 Items</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list
    .map((item) => {
      const qty = state.cart[item.id] || 0;
      const actionControl =
        qty > 0
          ? `
            <div class="qty-stepper">
              <button type="button" class="stepper-btn" aria-label="Decrease quantity" onclick="updateQty('${item.id}', -1)">−</button>
              <span class="stepper-val">${qty}</span>
              <button type="button" class="stepper-btn" aria-label="Increase quantity" onclick="updateQty('${item.id}', 1)">+</button>
            </div>
          `
          : `<button type="button" class="add-btn" onclick="updateQty('${item.id}', 1)">+ Add</button>`;

      return `
        <article class="product-card">
          <div>
            <div class="product-media">
              <span class="cat-chip">${item.category}</span>
              <img
                src="${item.image}"
                alt="${item.name}"
                class="product-img"
                loading="lazy"
                onerror="handleProductImageError(this, '${item.id}')"
              />
            </div>
          </div>
          <h3 class="product-title">${item.name}</h3>
          <div class="product-bottom">
            <span class="product-price">${STORE_CONFIG.currency} ${item.price.toFixed(2)}</span>
            ${actionControl}
          </div>
        </article>
      `;
    })
    .join("");
}

function handleProductImageError(imgEl, productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const parent = imgEl.parentElement;
  if (!parent || !product) return;
  imgEl.remove();
  const fallback = document.createElement("div");
  fallback.className = "product-fallback";
  fallback.innerHTML = `
    <span class="fallback-badge">${product.category}</span>
    <span class="fallback-name">${product.name}</span>
  `;
  parent.appendChild(fallback);
}

function resetFilters() {
  state.category = "All Items";
  state.search = "";
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.value = "";
  renderCategories();
  renderProducts();
}

/* Cart Logic */
function updateQty(productId, delta) {
  const current = state.cart[productId] || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    delete state.cart[productId];
  } else {
    state.cart[productId] = next;
  }
  saveCartToBrowser();
  renderProducts();
  renderCartDrawer();
  updateCartBadges(delta > 0);
  if (delta > 0) {
    showToast("Added to your CAMPUS CARE EXPRESS bag");
  }
}

function getCartItems() {
  return Object.entries(state.cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product || qty <= 0) return null;
      return { ...product, qty, lineTotal: product.price * qty };
    })
    .filter(Boolean);
}

function updateCartBadges(animate = false) {
  const items = getCartItems();
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const grandTotal = totalQty > 0 ? subtotal + STORE_CONFIG.deliveryFee : 0;

  const countEl = document.getElementById("headerCartCount");
  const mobileTextEl = document.getElementById("mobileDockText");
  const mobileTotalEl = document.getElementById("mobileDockTotal");
  const cartBtn = document.getElementById("openCartBtn");

  if (countEl) countEl.textContent = String(totalQty);
  if (mobileTextEl) mobileTextEl.textContent = `View Bag (${totalQty})`;
  if (mobileTotalEl) mobileTotalEl.textContent = `${STORE_CONFIG.currency} ${grandTotal.toFixed(2)}`;

  if (animate && cartBtn) {
    cartBtn.classList.remove("bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("bump");
  }
}

function renderCartDrawer() {
  const listEl = document.getElementById("cartItemsList");
  const subtotalEl = document.getElementById("cartSubtotal");
  const feeEl = document.getElementById("cartDeliveryFee");
  const totalEl = document.getElementById("cartGrandTotal");
  if (!listEl) return;

  const items = getCartItems();
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const fee = items.length > 0 ? STORE_CONFIG.deliveryFee : 0;
  const total = subtotal + fee;

  if (!items.length) {
    listEl.innerHTML = `<p style="color:var(--ink-muted);font-size:0.88rem;text-align:center;padding:18px 0;">Your bag is empty. Add items from the catalog to order for UCC Campus delivery.</p>`;
  } else {
    listEl.innerHTML = items
      .map(
        (item) => `
          <div class="cart-item">
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-sub">${STORE_CONFIG.currency} ${item.lineTotal.toFixed(2)} (${item.qty} × ${STORE_CONFIG.currency}${item.price.toFixed(2)})</div>
            </div>
            <div class="qty-stepper">
              <button type="button" class="stepper-btn" onclick="updateQty('${item.id}', -1)">−</button>
              <span class="stepper-val">${item.qty}</span>
              <button type="button" class="stepper-btn" onclick="updateQty('${item.id}', 1)">+</button>
            </div>
          </div>
        `
      )
      .join("");
  }

  if (subtotalEl) subtotalEl.textContent = `${STORE_CONFIG.currency} ${subtotal.toFixed(2)}`;
  if (feeEl) feeEl.textContent = `${STORE_CONFIG.currency} ${fee.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `${STORE_CONFIG.currency} ${total.toFixed(2)}`;
}

/* Optional Sign In / Sign Up (Saved in Browser Storage, Hidden on Landing Page) */
function renderAccountPanel() {
  const panel = document.getElementById("accountPanel");
  const badge = document.getElementById("headerAccountBadge");
  if (!panel) return;

  if (state.auth && state.auth.name) {
    if (badge) {
      badge.style.display = "inline-flex";
      badge.textContent = `Hi, ${state.auth.name.split(" ")[0]}`;
    }
    panel.innerHTML = `
      <p style="font-size:0.88rem;font-weight:800;color:var(--emerald-dark);margin-bottom:4px;">Signed in: ${state.auth.name}</p>
      <p style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:10px;">${state.auth.contact || "Saved in browser"}</p>
      <button type="button" class="secondary-btn" onclick="signOutAccount()">Sign Out</button>
    `;
  } else {
    if (badge) badge.style.display = "none";
    panel.innerHTML = `
      <p style="font-size:0.8rem;color:var(--ink-muted);margin-bottom:10px;">Optional: save your name/phone in browser storage for faster checkout.</p>
      <div class="field-group">
        <label class="field-label" for="authNameInput">Name or Nickname</label>
        <input id="authNameInput" type="text" class="field-input" placeholder="e.g. Kwame" />
      </div>
      <div class="field-group">
        <label class="field-label" for="authContactInput">Phone / WhatsApp</label>
        <input id="authContactInput" type="text" class="field-input" placeholder="e.g. 050..." />
      </div>
      <button type="button" class="primary-btn" onclick="saveAccountLogin()">Save Sign In / Sign Up</button>
    `;
  }
}

function saveAccountLogin() {
  const name = document.getElementById("authNameInput")?.value.trim();
  const contact = document.getElementById("authContactInput")?.value.trim();
  if (!name) {
    showToast("Enter a name to save optional sign-in");
    return;
  }
  state.auth = { name, contact };
  saveAuthToBrowser();
  renderAccountPanel();
  prefillDeliveryFromAuth();
  showToast("Saved in browser");
}

function signOutAccount() {
  state.auth = null;
  saveAuthToBrowser();
  renderAccountPanel();
  showToast("Signed out");
}

function prefillDeliveryFromAuth() {
  if (!state.auth) return;
  const nameField = document.getElementById("customerName");
  const phoneField = document.getElementById("customerPhone");
  if (nameField && !nameField.value && state.auth.name) nameField.value = state.auth.name;
  if (phoneField && !phoneField.value && state.auth.contact) phoneField.value = state.auth.contact;
}

/* Text or Call Preference */
function setContactMethod(method) {
  state.contactMethod = method;
  document.querySelectorAll(".choice-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.method === method);
  });
}

/* WhatsApp Checkout (Delivery Fill-Ins Saved Only at Delivery / Checkout Submission) */
function checkoutOnWhatsApp(event) {
  event.preventDefault();
  const items = getCartItems();
  if (!items.length) {
    showToast("Add at least one item before ordering");
    return;
  }

  const hallArea = document.getElementById("uccAreaSelect")?.value || "UCC Campus";
  const landmark = document.getElementById("deliveryLandmark")?.value.trim();
  const customerName = document.getElementById("customerName")?.value.trim() || "Campus Customer";
  const customerPhone = document.getElementById("customerPhone")?.value.trim() || "Not provided";
  const notes = document.getElementById("deliveryNotes")?.value.trim();

  if (!landmark) {
    showToast("Enter your hostel/hall room or landmark");
    document.getElementById("deliveryLandmark")?.focus();
    return;
  }

  const orderId = "CCE-" + Math.floor(1000 + Math.random() * 9000);
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const total = subtotal + STORE_CONFIG.deliveryFee;

  const deliveryRecord = {
    orderId,
    timestamp: new Date().toISOString(),
    location: STORE_CONFIG.location,
    hallArea,
    landmark,
    customerName,
    customerPhone,
    contactMethod: state.contactMethod,
    notes,
    subtotal,
    deliveryFee: STORE_CONFIG.deliveryFee,
    total,
    items: items.map(({ name, qty, lineTotal }) => ({ name, qty, lineTotal }))
  };

  try {
    localStorage.setItem(STORAGE_KEYS.lastDelivery, JSON.stringify(deliveryRecord));
  } catch (_) {}

  const contactEmoji = state.contactMethod === "Call" ? "📞" : "💬";

  const lines = [
    `🛍️ *${STORE_CONFIG.brandName}*`,
    `🧾 Order Ref: *${orderId}*`,
    `📍 Location: *${STORE_CONFIG.location} — ${hallArea}*`,
    `🏠 Landmark / Room: ${landmark}`,
    `👤 Customer: ${customerName} (${customerPhone})`,
    `${contactEmoji} Preferred Contact: *${state.contactMethod}*`,
    notes ? `📝 Note: ${notes}` : "",
    "",
    "📦 *Items:*",
    ...items.map((i) => `• ${i.name} ×${i.qty} — ${STORE_CONFIG.currency} ${i.lineTotal.toFixed(2)}`),
    "",
    `🧮 Subtotal: ${STORE_CONFIG.currency} ${subtotal.toFixed(2)}`,
    `🚚 Delivery Fee: ${STORE_CONFIG.currency} ${STORE_CONFIG.deliveryFee.toFixed(2)}`,
    `💳 *Total: ${STORE_CONFIG.currency} ${total.toFixed(2)}*`,
    `🔒 Packaging: Discreet / Unmarked`
  ]
    .filter(Boolean)
    .join("\n");

  const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

/* Drawers */
function toggleLeftDrawer(forceState) {
  const drawer = document.getElementById("leftDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const next = typeof forceState === "boolean" ? forceState : !drawer?.classList.contains("open");
  drawer?.classList.toggle("open", next);
  backdrop?.classList.toggle("open", next || document.getElementById("rightDrawer")?.classList.contains("open"));
}

function toggleRightDrawer(forceState) {
  const drawer = document.getElementById("rightDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const next = typeof forceState === "boolean" ? forceState : !drawer?.classList.contains("open");
  drawer?.classList.toggle("open", next);
  if (next) {
    renderCartDrawer();
    prefillDeliveryFromAuth();
  }
  backdrop?.classList.toggle("open", next || document.getElementById("leftDrawer")?.classList.contains("open"));
}

function closeAllDrawers() {
  document.getElementById("leftDrawer")?.classList.remove("open");
  document.getElementById("rightDrawer")?.classList.remove("open");
  document.getElementById("drawerBackdrop")?.classList.remove("open");
}

function registerAppServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadSavedState();
  initAgeGate();
  initMobileInstallPrompts();
  renderBanners();
  restartBannerTimer();
  renderCategories();
  renderProducts();
  renderCartDrawer();
  renderAccountPanel();
  updateCartBadges(false);
  registerAppServiceWorker();

  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    state.search = e.target.value || "";
    renderProducts();
  });

  document.getElementById("openMenuBtn")?.addEventListener("click", () => toggleLeftDrawer());
  document.getElementById("closeLeftDrawerBtn")?.addEventListener("click", () => toggleLeftDrawer(false));
  document.getElementById("openCartBtn")?.addEventListener("click", () => toggleRightDrawer(true));
  document.getElementById("mobileCartDock")?.addEventListener("click", () => toggleRightDrawer(true));
  document.getElementById("closeRightDrawerBtn")?.addEventListener("click", () => toggleRightDrawer(false));
  document.getElementById("drawerBackdrop")?.addEventListener("click", closeAllDrawers);
  document.getElementById("prevBannerBtn")?.addEventListener("click", prevBanner);
  document.getElementById("nextBannerBtn")?.addEventListener("click", nextBanner);

  document.querySelectorAll(".choice-pill").forEach((pill) => {
    pill.addEventListener("click", () => setContactMethod(pill.dataset.method));
  });

  document.getElementById("checkoutForm")?.addEventListener("submit", checkoutOnWhatsApp);
});
