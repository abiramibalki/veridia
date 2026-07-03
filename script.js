/* ================================================================
   VERIDIA — script.js
   Cultivating Conscious Style
   ================================================================ */

'use strict';


/* ----------------------------------------------------------------
   1. CATEGORY DATA
   Each category has: name, icon, tag, desc, and 6 products.
   Each product: name, price (₹), desc, img (Unsplash URL)
---------------------------------------------------------------- */
const CATEGORIES = {

  ethnic: {
    name: 'Ethnic Wear',
    icon: '🌸',
    tag: 'Festive Collection',
    desc: 'Handcrafted ethnic pieces blending tradition with contemporary silhouettes.',
    products: [
      {
        name: 'Anarkali Suit',
        price: 3890,
        desc: 'Floor-length floral anarkali in cotton-silk blend',
        img: 'ethnic anarkali suit.jpg',
      },
      {
        name: 'Saree',
        price: 2490,
        desc: 'Wide-leg palazzo with embroidered kurta top',
        img: 'ethnic saree.jpg',
      },
      {
        name: 'Chanderi Kurta',
        price: 1990,
        desc: 'Lightweight chanderi with block print motifs',
        img: 'ethnic chanderi kurta.jpg',
      },
      {
        name: 'Ethnic Co-ord Set',
        price: 3290,
        desc: 'Matching printed top and straight-fit trousers',
        img: 'ethnic coord set.jpg',
      },
      {
        name: 'Bandhani Dress',
        price: 2790,
        desc: 'Tie-dye bandhani in vibrant festival shades',
        img: 'ethnic bandhani.jpg',
      },
      {
        name: 'Lehenga Choli',
        price: 4290,
        desc: 'Hand-embroidered phulkari over plain kurta',
        img: 'ethnic lehenga choli.jpg',
      },
      {
        name: 'Sharara Set',
        price: 4290,
        desc: 'Hand-embroidered phulkari over plain kurta',
        img: 'ethnic sharara suit.jpg',
      },
      {
        name: 'Shalwar Kameez',
        price: 4290,
        desc: 'Hand-embroidered phulkari over plain kurta',
        img: 'ethnic shalwar kameez.jpg',
      },
    ],
  },

  croptops: {
    name: 'Crop Tops',
    icon: '✨',
    tag: 'Casual & Trendy',
    desc: 'Effortlessly stylish crop tops for every occasion — from brunch to beach.',
    products: [
      {
        name: 'Halter Neck Crop Top',
        price: 890,
        desc: 'Breathable linen in neutral earth tones',
        img: 'crop top halter neck.jpg',
      },
      {
        name: 'Smocked Crop Top',
        price: 990,
        desc: 'Elasticated smocked bodice in floral cotton',
        img: 'crop top smocked.jpg',
      },
      {
        name: 'Tie-Front Top',
        price: 790,
        desc: 'Knotted front crop in soft jersey fabric',
        img: 'crop top tie front.jpg',
      },
      {
        name: 'Off-Shoulder Crop Top',
        price: 1090,
        desc: 'Ruffled off-shoulder style in cotton voile',
        img: 'crop top off shoulder.jpg',
      },
      {
        name: 'Crochet Crop Top',
        price: 1290,
        desc: 'Handcrafted crochet detail with cotton lining',
        img: 'crop top crochet.jpg',
      },
      {
        name: 'Puff Sleeve Crop Top',
        price: 950,
        desc: 'Vintage puff sleeves in pastel cotton',
        img: 'crop top puff sleeve.jpg',
      },
      {
        name: 'Peplum Crop Top',
        price: 950,
        desc: 'Vintage puff sleeves in pastel cotton',
        img: 'crop top peplum.jpg',
      },
      {
        name: 'Camisole Crop Top',
        price: 950,
        desc: 'Vintage puff sleeves in pastel cotton',
        img: 'crop top camisole.jpg',
      },
    ],
  },

  skirts: {
    name: 'Skirts',
    icon: '🌿',
    tag: 'Everyday Essentials',
    desc: 'From midi to maxi — skirts that move beautifully and feel even better.',
    products: [
      {
        name: 'Linen Midi Skirt',
        price: 1690,
        desc: 'A-line midi in 100% organic linen',
        img: 'skirt linen midi.jpg',
      },
      {
        name: 'Wrap Skirt',
        price: 1490,
        desc: 'Adjustable wrap with floral block print',
        img: 'skirt wrap.jpg',
      },
      {
        name: 'Pleated Maxi Skirt',
        price: 2190,
        desc: 'Floor-length pleated skirt in earthy sage',
        img: 'skirt pleated maxi.jpg',
      },
      {
        name: 'Denim Mini Skirt',
        price: 1290,
        desc: 'Classic denim mini with raw hem detail',
        img: 'skirt denim mini.jpg',
      },
      {
        name: 'Tiered Boho Skirt',
        price: 1890,
        desc: 'Multi-tiered cotton in sunset print',
        img: 'skirt tiered boho.jpg',
      },
      {
        name: 'Pencil Skirt',
        price: 1590,
        desc: 'Tailored pencil cut in stretch crepe',
        img: 'skirt pencil.jpg',
      },
      {
        name: 'A-Line Skirt',
        price: 1590,
        desc: 'Tailored pencil cut in stretch crepe',
        img: 'skirt a line.jpg',
      },
      {
        name: 'Bubble Mini Skirt',
        price: 1590,
        desc: 'Tailored pencil cut in stretch crepe',
        img: 'skirt bubble mini.jpg',
      },
    ],
  },

  kurtis: {
    name: 'Kurtis',
    icon: '🌺',
    tag: 'Daily Wear',
    desc: 'Timeless kurtis for every mood — office, college, or casual outings.',
    products: [
      {
        name: 'Straight Cotton Kurti',
        price: 1190,
        desc: 'Classic straight-cut in handblock cotton',
        img: 'kurti straight.jpg',
      },
      {
        name: 'A-Line Printed Kurti',
        price: 1390,
        desc: 'Floral A-line in breathable rayon',
        img: 'kurti a line printed.jpg',
      },
      {
        name: 'Asymmetric Kurti',
        price: 1590,
        desc: 'High-low hem with embroidered neckline',
        img: 'kurti asymmetric.jpg',
      },
      {
        name: 'Angrakha Kurti',
        price: 1890,
        desc: 'Traditional angrakha wrap style in cotton silk',
        img: 'kurti angrakha.jpg',
      },
      {
        name: 'Long Kurti',
        price: 1490,
        desc: 'Calf-length tunic with side slits in georgette',
        img: 'kurti long.jpg',
      },
      {
        name: 'Anarkali Kurti',
        price: 2190,
        desc: 'Festive mirror embroidery on cotton base',
        img: 'kurti anarkali.jpg',
      },
      {
        name: 'Kaftan Kurti',
        price: 2190,
        desc: 'Festive mirror embroidery on cotton base',
        img: 'kurti kaftan.jpg',
      },
      {
        name: 'Tail Cut Kurti',
        price: 2190,
        desc: 'Festive mirror embroidery on cotton base',
        img: 'kurti tail cut.jpg',
      },
    ],
  },

  sarees: {
    name: 'Sarees',
    icon: '💫',
    tag: 'Tradition & Grace',
    desc: 'Heritage weaves and contemporary drapes — sarees for every celebration.',
    products: [
      {
        name: 'Kanjivaram Silk Saree',
        price: 12990,
        desc: 'Pure Kanjivaram with zari border',
        img: 'saree kanjivaram.jpg',
      },
      {
        name: 'Cotton Handloom Saree',
        price: 3490,
        desc: 'Lightweight handloom in soft earthy tones',
        img: 'saree cotton handloom.jpg',
      },
      {
        name: 'Chiffon Saree',
        price: 2890,
        desc: 'Elegant chiffon with embroidered border',
        img: 'saree chiffon.jpg',
      },
      {
        name: 'Ikkat Saree',
        price: 4990,
        desc: 'Handwoven Ikkat in bold geometric patterns',
        img: 'saree ikkat.jpg',
      },
      {
        name: 'Chanderi Saree',
        price: 5490,
        desc: 'Sheer chanderi with delicate block print',
        img: 'saree chanderi.jpg',
      },
      {
        name: 'Banarasi Saree',
        price: 3990,
        desc: 'Tie-dye bandhej in festival colours',
        img: 'saree banarasi.jpg',
      },
    ],
  },

  casual: {
    name: 'Casual Wear',
    icon: '☀️',
    tag: 'Everyday Easy',
    desc: 'Relaxed, comfortable styles for the days you want to feel good effortlessly.',
    products: [
      {
        name: 'Linen Shirt Dress',
        price: 2290,
        desc: 'Loose-fit shirt dress in washed linen',
        img: 'cw linen shirt.jpg',
      },
      {
        name: 'Jogger Set',
        price: 1890,
        desc: 'Cotton jogger and crop top co-ord',
        img: 'cw jogger set.jpg',
      },
      {
        name: 'Jumpsuits',
        price: 2790,
        desc: 'Multi-pocket utility in cotton twill',
        img: 'cw jumpsuit.jpg',
      },
      {
        name: 'Sundress',
        price: 1690,
        desc: 'Breezy sundress in vintage cotton print',
        img: 'cw sundresses.jpg',
      },
      {
        name: 'Oversized Tee Dress',
        price: 1390,
        desc: 'Comfy tee dress with side pocket',
        img: 'cw oversized tee.jpg',
      },
      {
        name: 'Wide-Leg Pants + Top',
        price: 2190,
        desc: 'Linen wide-leg with matching sleeveless top',
        img: 'cw wide leg top.jpg',
      },
    ],
  },

  tshirts: {
    name: 'T-Shirts',
    icon: '🌱',
    tag: 'Everyday Comfort',
    desc: 'Organic cotton tees — simple, soft, and made to last.',
    products: [
      {
        name: 'Classic White Tee',
        price: 690,
        desc: '100% organic cotton in clean white',
        img: 'tshirt classic white tee.jpg',
      },
      {
        name: 'Graphic Print Tee',
        price: 890,
        desc: 'Nature-inspired print on cotton jersey',
        img: 'tshirt graphic printed tee.jpg',
      },
      {
        name: 'Stripe Crew Tee',
        price: 790,
        desc: 'Fine stripe in earthy two-tone cotton',
        img: 'tshirt striped crew tee.jpg',
      },
      {
        name: 'Oversized Drop Tee',
        price: 990,
        desc: 'Relaxed oversized drop-shoulder fit',
        img: 'tshirt oversized drop tee.jpg',
      },
      {
        name: 'Ribbed Fitted Tee',
        price: 750,
        desc: 'Fitted ribbed cotton with scoop neck',
        img: 'tshirt ribbed tee.jpg',
      },
      {
        name: 'Long-Sleeve Slub Tee',
        price: 990,
        desc: 'Slub texture long sleeve in sage green',
        img: 'tshirt long sleeve slub.jpg',
      },
    ],
  },

  shalwar: {
    name: 'Shalwar Suits',
    icon: '🪷',
    tag: 'Traditional Grace',
    desc: 'Classic shalwar kameez in contemporary cuts — for every occasion.',
    products: [
      {
        name: 'Cotton Shalwar Set',
        price: 2190,
        desc: 'Soft cotton kameez with straight shalwar',
        img: 'shalwar cotton set.jpg',
      },
      {
        name: 'Embroidered Suit',
        price: 3490,
        desc: 'Chikan embroidery on white cotton',
        img: 'shalwar embroidered.jpg',
      },
      {
        name: 'Printed Pakistani Suit',
        price: 2890,
        desc: 'Flowing georgette with floral print',
        img: 'shalwar printed pakistani.jpg',
      },
      {
        name: 'Linen Pant Suit',
        price: 3190,
        desc: 'Contemporary linen kurta-pant co-ord',
        img: 'shalwar linen pant suit.jpg',
      },
      {
        name: 'Sharara Set',
        price: 3890,
        desc: 'Flared sharara with short kurta and dupatta',
        img: 'shalwar sharara set.jpg',
      },
      {
        name: 'Culotte Suit',
        price: 2590,
        desc: 'Modern culotte-cut shalwar with embroidered kameez',
        img: 'shalwar culotte suit.jpg',
      },
    ],
  },

  lehenga: {
    name: 'Lehenga',
    icon: '👑',
    tag: 'Bridal & Festive',
    desc: 'Statement lehengas for your most special moments.',
    products: [
      {
        name: 'Bridal Lehenga',
        price: 24990,
        desc: 'Heavy embroidered silk with blouse and dupatta',
        img: 'lehenga bridal.jpg',
      },
      {
        name: 'Floral Lehenga',
        price: 8990,
        desc: 'Delicate floral print on organza skirt',
        img: 'lehenga floral.jpg',
      },
      {
        name: 'Mirror Work Lehenga',
        price: 12990,
        desc: 'Rajasthani mirror embroidery on georgette',
        img: 'lehenga mirror work.jpg',
      },
      {
        name: 'Pastel Lehenga Set',
        price: 9490,
        desc: 'Soft pastel tones with sequin border',
        img: 'lehenga pastel.jpg',
      },
      {
        name: 'Banarasi Lehenga',
        price: 15990,
        desc: 'Handwoven Banarasi brocade with gold zari',
        img: 'lehenga banarasi.jpg',
      },
      {
        name: 'Crop Top Lehenga',
        price: 7990,
        desc: 'Contemporary crop blouse with flared skirt',
        img: 'lehenga crop top.jpg',
      },
    ],
  },

  dresses: {
    name: 'Maxi & Midi Dresses',
    icon: '🌸',
    tag: 'Effortless Style',
    desc: 'Flowy maxis and elegant midis for every woman, every season.',
    products: [
      {
        name: 'Linen Maxi Dress',
        price: 2990,
        desc: 'Floor-length linen in ivory and sage',
        img: 'linen maxi.jpg',
      },
      {
        name: 'Floral Midi Dress',
        price: 2490,
        desc: 'Garden floral print on cotton voile midi',
        img: 'floral midi.jpg',
      },
      {
        name: 'Wrap Midi Dress',
        price: 2290,
        desc: 'Flattering wrap tie with deep V neckline',
        img: 'wrap midi.jpg',
      },
      {
        name: 'Smocked Maxi Dress',
        price: 2790,
        desc: 'Elasticated smocking through the bodice',
        img: 'smocked maxi.jpg',
      },
      {
        name: 'Slip Maxi Dress',
        price: 2590,
        desc: 'Satin-finish slip maxi in evening hues',
        img: 'slip maxi.jpg',
      },
      {
        name: 'Printed Midi Dress',
        price: 2190,
        desc: 'Geometric print in sustainable cotton',
        img: 'printed midi.jpg',
      },
    ],
  },

};


/* ----------------------------------------------------------------
   2. CART STATE
---------------------------------------------------------------- */
let cart = [];


/* ----------------------------------------------------------------
   3. CART FUNCTIONS
---------------------------------------------------------------- */

/**
 * Add an item to the cart, or increment qty if it exists.
 * @param {string} name
 * @param {number} price
 * @param {string} img
 */
function addToCart(name, price, img) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, img, qty: 1 });
  }
  renderCart();
  showToast(name + ' added to your bag');
}

/**
 * Remove an item from the cart entirely.
 * @param {string} name
 */
function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name);
  renderCart();
}

/**
 * Increment or decrement an item's qty; remove if it reaches 0.
 * @param {string} name
 * @param {number} delta  +1 or -1
 */
function changeQty(name, delta) {
  const item = cart.find((i) => i.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(name);
  } else {
    renderCart();
  }
}

/**
 * Re-render the cart panel DOM from the current cart[] state.
 */
function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalCount;

  const itemsEl  = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML  = '<p class="cart-empty-msg">Your bag is empty</p>';
    footerEl.style.display = 'none';
    return;
  }

  let total = 0;
  let html  = '';

  cart.forEach((item) => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;

    html += `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}" loading="lazy" />
        <div class="cart-item-body">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
          <div class="cart-item-row">
            <div class="qty-controls">
              <button class="qty-btn" onclick="changeQty('${item.name}', -1)" aria-label="Decrease quantity">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="changeQty('${item.name}', 1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="item-remove" onclick="removeFromCart('${item.name}')">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  itemsEl.innerHTML = html;
  document.getElementById('cartTotal').textContent = '₹' + total.toLocaleString('en-IN');
  footerEl.style.display = 'block';
}


/* ----------------------------------------------------------------
   4. CART PANEL OPEN / CLOSE
---------------------------------------------------------------- */
function openCart() {
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}


/* ----------------------------------------------------------------
   5. EXPLORE PAGE OPEN / CLOSE
---------------------------------------------------------------- */

/**
 * Open the explore page for a given category key.
 * @param {string} key  key into CATEGORIES object
 */
function openCategory(key) {
  const cat = CATEGORIES[key];
  if (!cat) return;

  // Populate header
  document.getElementById('exploreTitle').textContent   = cat.name;
  document.getElementById('exploreIcon').textContent    = cat.icon;
  document.getElementById('exploreCatName').textContent = cat.name;
  document.getElementById('exploreCatDesc').textContent = cat.desc;

  // Build product tiles
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = cat.products
    .map((product, index) => buildProductTile(product, key, index))
    .join('');

  // Show overlay
  const page = document.getElementById('explorePage');
  page.classList.add('active');
  page.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

/**
 * Build the HTML for a single product tile.
 * @param {Object} product
 * @param {string} catKey
 * @param {number} index
 * @returns {string} HTML string
 */
function buildProductTile(product, catKey, index) {
  const wishId = `wish-${catKey}-${index}`;
  return `
    <div class="product-tile">
      <img src="${product.img}" alt="${product.name}" loading="lazy" />
      <div class="tile-info">
        <p class="tile-name">${product.name}</p>
        <p class="tile-desc">${product.desc}</p>
        <p class="tile-price">₹${product.price.toLocaleString('en-IN')}</p>
        <div class="tile-btns">
          <button
            class="btn-tile-cart"
            onclick="addToCart('${product.name}', ${product.price}, '${product.img}')"
          >
            Add to bag
          </button>
          <button
            class="btn-tile-wish"
            id="${wishId}"
            onclick="toggleWishlist(this)"
            aria-label="Add to wishlist"
          >
            <i class="fa-regular fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function closeExplore() {
  document.getElementById('explorePage').classList.remove('active');
  document.body.style.overflow = '';
}


/* ----------------------------------------------------------------
   6. WISHLIST TOGGLE
---------------------------------------------------------------- */
function toggleWishlist(btn) {
  const isActive = btn.classList.toggle('active');
  btn.innerHTML = isActive
    ? '<i class="fa-solid fa-heart"></i>'
    : '<i class="fa-regular fa-heart"></i>';
  showToast(isActive ? 'Added to wishlist' : 'Removed from wishlist');
}


/* ----------------------------------------------------------------
   7. TOAST NOTIFICATION
---------------------------------------------------------------- */
let toastTimer = null;

/**
 * Show a brief toast message.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}


/* ----------------------------------------------------------------
   8. DARK MODE TOGGLE
---------------------------------------------------------------- */
function initDarkMode() {
  const btn  = document.getElementById('darkToggle');
  const icon = btn.querySelector('i');

  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    icon.className = isDark ? 'fa-solid fa-sun' : 'fa-regular fa-moon';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Toggle dark mode');
  });
}


/* ----------------------------------------------------------------
   9. SEARCH
---------------------------------------------------------------- */
function initSearch() {
  document.getElementById('searchBtn').addEventListener('click', () => {
    const query = prompt('Search VERIDIA:');
    if (query && query.trim()) {
      showToast('Searching for "' + query.trim() + '"...');
    }
  });
}


/* ----------------------------------------------------------------
   10. ACTIVE NAV LINK ON SCROLL
---------------------------------------------------------------- */
function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('section[id], div[id]'));
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + id
            );
          });
        }
      });
    },
    { rootMargin: '-50% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}


/* ----------------------------------------------------------------
   11. CONTACT FORM
---------------------------------------------------------------- */
function handleFormSubmit(event) {
  event.preventDefault();
  showToast('Message sent! We\'ll reply within 24 hours.');
  event.target.reset();
}

// Expose globally so the inline onsubmit can reach it
window.handleFormSubmit = handleFormSubmit;


/* ----------------------------------------------------------------
   12. EVENT LISTENERS — wired up after DOM ready
---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

  /* Cart open / close */
  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('cartOverlay')) closeCart();
  });

  /* Explore page back button */
  document.getElementById('exploreBack').addEventListener('click', closeExplore);

  /* Category card buttons */
  document.querySelectorAll('.cat-card').forEach((card) => {
    const btn = card.querySelector('.btn-explore-cat');
    const key = card.dataset.category;
    if (btn && key) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCategory(key);
      });
      // Also allow clicking anywhere on the card
      card.addEventListener('click', () => openCategory(key));
    }
  });

  /* Dark mode */
  initDarkMode();

  /* Search */
  initSearch();

  /* Nav scroll spy */
  initScrollSpy();

  /* Keyboard: Escape closes panels */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeExplore();
    }
  });

});


/* ----------------------------------------------------------------
   13. GLOBAL EXPOSURES
   Functions called via inline HTML attributes must be on window.
---------------------------------------------------------------- */
window.addToCart      = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty      = changeQty;
window.openCart       = openCart;
window.closeCart      = closeCart;
window.openCategory   = openCategory;
window.closeExplore   = closeExplore;
window.toggleWishlist = toggleWishlist;
window.showToast      = showToast;
