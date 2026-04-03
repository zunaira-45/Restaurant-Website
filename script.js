/**
 * AURUM Restaurant — script.js  v2.0
 * Full menu data · Dish modals · Reservation modal · Gallery lightbox
 * Animations · Form validation · No alcohol
 */

"use strict";

/* ============================================================
   MENU DATA — All categories, no alcohol
   ============================================================ */
const MENU_DATA = [
  /* ---------- STARTERS ---------- */
  {
    id: 1, category: "starters", name: "Tuna Tartare",
    price: "$24", tag: "Starter",
    img: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=1000&q=90",
    desc: "Sashimi-grade bluefin tuna hand-cut to order, served with silky avocado mousse, citrus ponzu, crispy wonton crisps, and delicate microgreens.",
    meta: ["Gluten-Free Option", "Dairy-Free", "Chef's Pick"]
  },
  {
    id: 2, category: "starters", name: "Burrata & Heritage Tomato",
    price: "$18", tag: "Starter",
    img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=1000&q=90",
    desc: "House-made buffalo burrata nestled on a bed of heirloom tomatoes, finished with cold-pressed basil oil, fleur de sel, and aged balsamic.",
    meta: ["Vegetarian", "Gluten-Free"]
  },
  {
    id: 3, category: "starters", name: "Truffle Arancini",
    price: "$22", tag: "Starter",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=90",
    desc: "Crispy golden risotto balls filled with black truffle, fontina cheese, and wild mushroom duxelles, served with truffle aioli.",
    meta: ["Vegetarian", "Bestseller"]
  },

  /* ---------- MAINS ---------- */
  {
    id: 4, category: "mains", name: "A5 Wagyu Ribeye",
    price: "$120", tag: "Main",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&q=90",
    desc: "Japanese A5 wagyu, seared over charcoal, served with roasted bone marrow, truffle jus, watercress salad, and crispy potato terrine.",
    meta: ["Gluten-Free", "Signature Dish", "Premium"]
  },
  {
    id: 5, category: "mains", name: "Butter Poached Lobster",
    price: "$85", tag: "Main",
    img: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=1000&q=90",
    desc: "Fresh Maine lobster tail slow-poached in clarified butter, presented with saffron risotto, topped with sustainable caviar and champagne beurre blanc.",
    meta: ["Gluten-Free", "Chef's Favourite"]
  },
  {
    id: 6, category: "mains", name: "Roasted Duck Breast",
    price: "$58", tag: "Main",
    img: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=1000&q=90",
    desc: "Slow-roasted Muscovy duck, lacquered with cherry gastrique, served with velvety celeriac purée, charred leek, and crispy skin crackling.",
    meta: ["Gluten-Free Option", "Seasonal"]
  },

  /* ---------- BURGERS ---------- */
  {
    id: 7, category: "burgers", name: "The Gold Standard Burger",
    price: "$28", tag: "Burger",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&q=90",
    desc: "Double smash patty of dry-aged USDA prime beef, aged cheddar, house-pickled jalapeños, caramelized onions, gold truffle aioli on a toasted brioche bun.",
    meta: ["Bestseller", "Customizable"]
  },
  {
    id: 8, category: "burgers", name: "Black Truffle Cheeseburger",
    price: "$32", tag: "Burger",
    img: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=1000&q=90",
    desc: "Grass-fed beef patty topped with shaved black truffle, Gruyère, wild rocket, vine tomato, and black truffle mayo on a pretzel bun.",
    meta: ["Premium", "Chef's Pick"]
  },
  {
    id: 9, category: "burgers", name: "Crispy Chicken Burger",
    price: "$22", tag: "Burger",
    img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=1000&q=90",
    desc: "Double-brined buttermilk fried chicken fillet, sriracha slaw, bread & butter pickles, house ranch, served in a toasted sesame brioche bun.",
    meta: ["Spicy Option", "Popular"]
  },
  {
    id: 10, category: "burgers", name: "Beyond Mushroom Burger",
    price: "$24", tag: "Burger",
    img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=1000&q=90",
    desc: "Plant-based patty with roasted portobello, smoked vegan cheddar, avocado, sun-dried tomato pesto, on a whole-grain artisan bun.",
    meta: ["Vegan", "Plant-Based"]
  },

  /* ---------- PIZZAS ---------- */
  {
    id: 11, category: "pizzas", name: "Margherita di Bufala",
    price: "$22", tag: "Pizza",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&q=90",
    desc: "Neapolitan-style 72-hour cold-fermented dough, hand-crushed San Marzano tomatoes, DOP buffalo mozzarella, fresh basil, and Sicilian olive oil.",
    meta: ["Vegetarian", "Wood-Fired", "Authentic"]
  },
  {
    id: 12, category: "pizzas", name: "Black Truffle & Prosciutto",
    price: "$36", tag: "Pizza",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&q=90",
    desc: "White base of crème fraîche and fontina, topped with shaved black truffle, 24-month aged prosciutto di Parma, wild rocket, and truffle oil.",
    meta: ["Premium", "Chef's Signature"]
  },
  {
    id: 13, category: "pizzas", name: "Spicy Nduja & Honey",
    price: "$26", tag: "Pizza",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1000&q=90",
    desc: "Fiery Calabrian nduja sausage on San Marzano base, fior di latte mozzarella, finished with raw Sicilian honey and fresh chilli flakes.",
    meta: ["Spicy", "Popular"]
  },
  {
    id: 14, category: "pizzas", name: "Four Cheese Royale",
    price: "$28", tag: "Pizza",
    img: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=1000&q=90",
    desc: "Gorgonzola dolce, taleggio, aged parmigiano reggiano, and smoked scamorza on a honey-garlic base, topped with candied walnuts.",
    meta: ["Vegetarian", "Indulgent"]
  },

  /* ---------- SANDWICHES ---------- */
  {
    id: 15, category: "sandwiches", name: "Wagyu Beef Club",
    price: "$34", tag: "Sandwich",
    img: "https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=1000&q=90",
    desc: "Slow-braised wagyu brisket, smoked gouda, caramelized onion jam, arugula, and horseradish cream on toasted sourdough.",
    meta: ["Premium", "Hearty"]
  },
  {
    id: 16, category: "sandwiches", name: "Lobster Roll",
    price: "$42", tag: "Sandwich",
    img: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000&q=90",
    desc: "Fresh Maine lobster dressed in light tarragon mayo, served in a butter-toasted brioche hot-dog bun with crispy shallots and celery leaves.",
    meta: ["Seasonal", "Premium"]
  },
  {
    id: 17, category: "sandwiches", name: "Lobster Roll",
    price: "$42", tag: "Sandwich",
    img: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000&q=90",
    desc: "Fresh Maine lobster dressed in light tarragon mayo, served in a butter-toasted brioche hot-dog bun with crispy shallots and celery leaves.",
    meta: ["Seasonal", "Premium"]
  },
  {
    id: 18, category: "sandwiches", name: "Caprese Focaccia",
    price: "$16", tag: "Sandwich",
    img: "https://images.unsplash.com/photo-1542834291-c514e77b215f?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1542834291-c514e77b215f?w=1000&q=90",
    desc: "House-baked rosemary focaccia layered with fresh mozzarella, heirloom tomatoes, basil pesto, and aged balsamic glaze.",
    meta: ["Vegetarian", "Fresh"]
  },

  /* ---------- FAST FOOD ---------- */
  {
    id: 19, category: "fastfood", name: "Truffle Parmesan Fries",
    price: "$14", tag: "Fast Food",
    img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=1000&q=90",
    desc: "Double-fried hand-cut Maris Piper potatoes tossed in black truffle oil, shaved parmigiano reggiano, and fresh chives with house aioli.",
    meta: ["Vegetarian", "Bestseller"]
  },
  {
    id: 20, category: "fastfood", name: "Crispy Calamari",
    price: "$18", tag: "Fast Food",
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=1000&q=90",
    desc: "Lightly dusted squid rings fried to golden perfection, served with spicy marinara, lemon aioli, and fresh lemon wedges.",
    meta: ["Gluten-Free Option", "Shareable"]
  },
  {
    id: 21, category: "fastfood", name: "Loaded Chicken Tenders",
    price: "$16", tag: "Fast Food",
    img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1562967914-608f82629710?w=1000&q=90",
    desc: "Panko-crusted free-range chicken tenders with honey mustard, buffalo sauce, smoked BBQ, and a side of creamy coleslaw.",
    meta: ["Kids Friendly", "Customizable"]
  },
  {
    id: 22, category: "fastfood", name: "Mac & Gold Cheese",
    price: "$20", tag: "Fast Food",
    img: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=1000&q=90",
    desc: "House pasta in four-cheese béchamel (aged cheddar, gruyère, fontina, parm) with black truffle shavings and toasted panko crust.",
    meta: ["Vegetarian", "Comfort Food", "Indulgent"]
  },

  /* ---------- DESSERTS ---------- */
  {
    id: 23, category: "desserts", name: "Valrhona Chocolate Soufflé",
    price: "$22", tag: "Dessert",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1000&q=90",
    desc: "72% Valrhona dark chocolate soufflé baked to order, served with warm crème anglaise, vanilla ice cream, and edible 24k gold leaf.",
    meta: ["Gluten-Free", "Chef's Signature", "15 min prep"]
  },
  {
    id: 24, category: "desserts", name: "Tahitian Crème Brûlée",
    price: "$16", tag: "Dessert",
    img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=1000&q=90",
    desc: "Classic Tahitian vanilla custard with a perfectly torched caramelised sugar crust, fresh seasonal berries, and a tuile biscuit.",
    meta: ["Gluten-Free", "Classic"]
  },
  {
    id: 25, category: "desserts", name: "Strawberry Pavlova",
    price: "$18", tag: "Dessert",
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1000&q=90",
    desc: "Hand-whipped meringue nest with Chantilly cream, macerated strawberries, passion-fruit curd, and fresh mint.",
    meta: ["Gluten-Free", "Seasonal", "Light"]
  },
  {
    id: 26, category: "desserts", name: "Affogato Al Cioccolato",
    price: "$14", tag: "Dessert",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000&q=90",
    desc: "A scoop of house-churned vanilla gelato 'drowned' in rich double-shot espresso, served with a dark chocolate tuile.",
    meta: ["Gluten-Free", "Quick", "Italian"]
  },

  /* ---------- DRINKS (no alcohol) ---------- */
  {
    id: 27, category: "drinks", name: "Mango Sunset Mocktail",
    price: "$9", tag: "Mocktail",
    img: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=1000&q=90",
    desc: "Fresh Alphonso mango purée, passionfruit syrup, lime juice, ginger beer, and crushed ice, garnished with dehydrated mango and mint.",
    meta: ["Vegan", "Refreshing", "No Alcohol"]
  },
  {
    id: 28, category: "drinks", name: "Berry Hibiscus Lemonade",
    price: "$8", tag: "Fresh Juice",
    img: "https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=1000&q=90",
    desc: "House-pressed lemon juice with hibiscus flower syrup, mixed berry purée, fresh mint, and sparkling water over pebble ice.",
    meta: ["Vegan", "No Sugar Added", "No Alcohol"]
  },
  {
    id: 29, category: "drinks", name: "Salted Caramel Milkshake",
    price: "$11", tag: "Shake",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1000&q=90",
    desc: "Thick-blended house-churned vanilla ice cream with Himalayan salted caramel sauce, topped with whipped cream, a caramel drizzle, and a toffee shard.",
    meta: ["Vegetarian", "Indulgent", "No Alcohol"]
  },
  {
    id: 30, category: "drinks", name: "Tropical Green Detox",
    price: "$10", tag: "Fresh Juice",
    img: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=1000&q=90",
    desc: "Cold-pressed pineapple, cucumber, spinach, green apple, ginger root, and lime — served chilled with no added sugar.",
    meta: ["Vegan", "Detox", "No Added Sugar", "No Alcohol"]
  },
  {
    id: 31, category: "drinks", name: "Rose Lychee Fizz",
    price: "$9", tag: "Mocktail",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1000&q=90",
    desc: "Lychee juice, rose water, fresh lime, muddled raspberries, and premium tonic water — a floral fizz that dazzles.",
    meta: ["Vegan", "Floral", "No Alcohol"]
  },
  {
    id: 32, category: "drinks", name: "Chocolate Hazelnut Shake",
    price: "$12", tag: "Shake",
    img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&q=80",
    imgFull: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=1000&q=90",
    desc: "Valrhona chocolate ice cream blended with roasted hazelnut praline, cold brew coffee, and oat milk, topped with dark chocolate shavings.",
    meta: ["Vegetarian", "Premium", "No Alcohol"]
  }
];

/* ============================================================
   UTILITY: Open / Close Modals
   ============================================================ */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Trap focus: move focus to close button
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on overlay click
['dishModal', 'reservationModal'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('click', e => { if (e.target === el) closeModal(id); });
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal('dishModal');
    closeModal('reservationModal');
    closeLightbox();
  }
});

/* ============================================================
   DISH DETAIL MODAL
   ============================================================ */
function openDishModal(item) {
  document.getElementById('modalImg').src       = item.imgFull || item.img;
  document.getElementById('modalImg').alt       = item.name;
  document.getElementById('modalTag').textContent  = item.tag;
  document.getElementById('modalDishName').textContent = item.name;
  document.getElementById('modalPrice').textContent    = item.price;
  document.getElementById('modalDesc').textContent     = item.desc;

  // Meta badges
  const metaEl = document.getElementById('modalMeta');
  metaEl.innerHTML = (item.meta || []).map(m => `<span>${m}</span>`).join('');

  openModal('dishModal');
}

// Wire close buttons
document.getElementById('dishModalClose').addEventListener('click',  () => closeModal('dishModal'));
document.getElementById('dishModalClose2').addEventListener('click', () => closeModal('dishModal'));

// "Book a Table" inside dish modal → open reservation modal
document.getElementById('modalReserveBtn').addEventListener('click', () => {
  closeModal('dishModal');
  setTimeout(() => openModal('reservationModal'), 200);
});

/* ============================================================
   BUILD MENU CARDS from MENU_DATA
   ============================================================ */
function buildMenuCards(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const items = filter === 'all' ? MENU_DATA : MENU_DATA.filter(i => i.category === filter);

  // Animate out
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(12px)';

  setTimeout(() => {
    grid.innerHTML = '';
    items.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'menu-card scroll-reveal';
      card.dataset.category = item.category;
      card.style.transitionDelay = `${idx * 0.04}s`;
      card.innerHTML = `
        <div class="menu-card-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
          <div class="menu-card-overlay" data-id="${item.id}"><span>View Details</span></div>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3>${item.name}</h3><span class="price">${item.price}</span>
          </div>
          <p>${item.desc.substring(0, 90)}...</p>
          <span class="tag">${item.tag}</span>
        </div>`;
      grid.appendChild(card);

      // Click on overlay → dish modal
      card.querySelector('.menu-card-overlay').addEventListener('click', () => openDishModal(item));
      // Click on whole card also opens modal
      card.querySelector('.menu-card-body').addEventListener('click', () => openDishModal(item));
    });

    // Re-observe scroll reveal for new cards
    observeScrollReveal();

    // Animate in
    grid.style.transition = 'opacity .35s ease, transform .35s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 220);
}

/* ============================================================
   MENU FILTER BUTTONS
   ============================================================ */
function initMenuFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildMenuCards(btn.dataset.filter);
    });
  });
  // Initial render
  buildMenuCards('all');
}

/* ============================================================
   CARD TILT EFFECT
   ============================================================ */
function applyTilt(card) {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    card.style.transform = `perspective(600px) rotateY(${x*8}deg) rotateX(${-y*6}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
}

// Observe DOM for new cards and apply tilt
const tiltObserver = new MutationObserver(() => {
  document.querySelectorAll('.menu-card:not([data-tilt])').forEach(c => {
    c.dataset.tilt = '1';
    applyTilt(c);
  });
});

/* ============================================================
   SCROLL REVEAL — Intersection Observer
   ============================================================ */
function observeScrollReveal() {
  const els = document.querySelectorAll('.scroll-reveal:not(.visible)');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

/* ============================================================
   GALLERY LIGHTBOX
   ============================================================ */
let lightboxItems = [];
let lightboxIndex = 0;

function openLightbox(index) {
  lightboxIndex = index;
  showLightboxSlide();
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function showLightboxSlide() {
  const item = lightboxItems[lightboxIndex];
  const img  = document.getElementById('lightboxImg');
  img.style.opacity = '0';
  img.src = item.src;
  img.alt = item.caption;
  img.onload = () => { img.style.transition = 'opacity .3s'; img.style.opacity = '1'; };
  document.getElementById('lightboxCaption').textContent = item.caption;
  document.getElementById('lightboxCounter').textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
}

function initGallery() {
  const items = document.querySelectorAll('.gallery-item');
  lightboxItems = Array.from(items).map(el => ({
    src:     el.dataset.src,
    caption: el.dataset.caption || ''
  }));

  items.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox') || e.target === document.querySelector('.lightbox-img-wrap')) closeLightbox();
  });

  document.getElementById('lightboxPrev').addEventListener('click', e => {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    showLightboxSlide();
  });

  document.getElementById('lightboxNext').addEventListener('click', e => {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    showLightboxSlide();
  });

  // Keyboard arrow navigation
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('active')) return;
    if (e.key === 'ArrowLeft')  { lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length; showLightboxSlide(); }
    if (e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % lightboxItems.length; showLightboxSlide(); }
  });

  // Touch swipe support
  let touchStartX = 0;
  const lb = document.getElementById('lightbox');
  lb.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; });
  lb.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      else          lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      showLightboxSlide();
    }
  });
}

/* ============================================================
   FORM VALIDATION UTILITY
   ============================================================ */
function validateField(inputId, errId, check) {
  const el  = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (!el || !err) return true;
  const valid = check(el.value.trim());
  el.classList.toggle('error', !valid);
  err.classList.toggle('show', !valid);
  return valid;
}

const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const notEmpty = v => v.length > 1;
const isPhone  = v => v.length >= 7;

function setupFormFocusEffects(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('focus', () => { el.style.transform = 'scale(1.01)'; });
    el.addEventListener('blur',  () => { el.style.transform = ''; el.classList.remove('error'); });
  });
  // Set min date for all date inputs
  form.querySelectorAll('input[type="date"]').forEach(d => {
    d.setAttribute('min', new Date().toISOString().split('T')[0]);
  });
}

/* ============================================================
   RESERVATION MODAL FORM — Validation & Submission
   ============================================================ */
function initModalReservationForm() {
  setupFormFocusEffects('modalReservationForm');
  const form    = document.getElementById('modalReservationForm');
  const success = document.getElementById('modalFormSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    if (!validateField('mFname', 'mFnameErr', notEmpty)) ok = false;
    if (!validateField('mLname', 'mLnameErr', notEmpty)) ok = false;
    if (!validateField('mEmail', 'mEmailErr', isEmail))  ok = false;
    if (!validateField('mPhone', 'mPhoneErr', isPhone))  ok = false;
    if (!validateField('mDate',  'mDateErr',  notEmpty)) ok = false;
    if (!validateField('mTime',  'mTimeErr',  notEmpty)) ok = false;
    if (!ok) return;

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Reserving...';
    btn.disabled = true;
    btn.style.opacity = '.7';

    setTimeout(() => {
      form.querySelectorAll('input, select, textarea').forEach(el => el.style.display = 'none');
      form.querySelectorAll('.form-row, .form-group').forEach(el => el.style.display = 'none');
      btn.style.display = 'none';
      success.classList.add('show');
    }, 1200);
  });
}

/* ============================================================
   RESERVATION SECTION FORM — Validation & Submission
   ============================================================ */
function initSectionReservationForm() {
  setupFormFocusEffects('sectionReservationForm');
  const form    = document.getElementById('sectionReservationForm');
  const success = document.getElementById('sectionFormSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    if (!validateField('sFname', 'sFnameErr', notEmpty)) ok = false;
    if (!validateField('sLname', 'sLnameErr', notEmpty)) ok = false;
    if (!validateField('sEmail', 'sEmailErr', isEmail))  ok = false;
    if (!validateField('sPhone', 'sPhoneErr', isPhone))  ok = false;
    if (!validateField('sDate',  'sDateErr',  notEmpty)) ok = false;
    if (!validateField('sTime',  'sTimeErr',  notEmpty)) ok = false;
    if (!ok) return;

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Reserving...';
    btn.disabled = true;
    btn.style.opacity = '.7';

    setTimeout(() => {
      form.style.transition = 'opacity .4s, transform .4s';
      form.style.opacity = '0';
      form.style.transform = 'translateY(-10px)';
      setTimeout(() => {
        form.style.display = 'none';
        success.classList.add('show');
      }, 450);
    }, 1200);
  });
}

/* ============================================================
   WIRE ALL "RESERVE" BUTTONS → open reservation modal
   ============================================================ */
function wireReserveButtons() {
  const ids = ['navReserveBtn', 'heroReserveBtn', 'aboutReserveBtn', 'floatReserveBtn'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => openModal('reservationModal'));
  });

  // Offer "Book Now" buttons
  document.querySelectorAll('.offer-book-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal('reservationModal'));
  });

  // Reservation modal close buttons
  document.getElementById('resModalClose').addEventListener('click', () => closeModal('reservationModal'));
}

/* ============================================================
   TESTIMONIALS CAROUSEL
   ============================================================ */
function initCarousel() {
  const track   = document.getElementById('testimonialsTrack');
  const cards   = track.querySelectorAll('.testimonial-card');
  const dotsWrap = document.getElementById('carouselDots');
  let current = 0, interval;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => { go(i); resetAuto(); });
    dotsWrap.appendChild(dot);
  });

  function go(idx) {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function resetAuto() { clearInterval(interval); interval = setInterval(() => go(current + 1), 5500); }

  document.getElementById('prevBtn').addEventListener('click', () => { go(current - 1); resetAuto(); });
  document.getElementById('nextBtn').addEventListener('click', () => { go(current + 1); resetAuto(); });
  interval = setInterval(() => go(current + 1), 5500);
}

/* ============================================================
   NAVBAR — scroll & mobile toggle
   ============================================================ */
function initNavbar() {
  const nav    = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  const spans  = toggle.querySelectorAll('span');

  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), { passive: true });

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    spans[0].style.transform = open ? 'rotate(45deg) translate(4px, 5px)'  : '';
    spans[1].style.opacity   = open ? '0' : '1';
    spans[2].style.transform = open ? 'rotate(-45deg) translate(4px, -5px)': '';
  });

  links.querySelectorAll('a, button').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) cur = s.id; });
    document.querySelectorAll('a.nav-link').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${cur}`);
    });
  }, { passive: true });
}

/* ============================================================
   SCROLL TO TOP
   ============================================================ */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   HERO PARALLAX
   ============================================================ */
function initParallax() {
  const content = document.querySelector('.hero-content');
  if (!content) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      content.style.transform = `translateY(${y * .18}px)`;
      content.style.opacity   = String(1 - (y / window.innerHeight) * 1.3);
    }
  }, { passive: true });
}

/* ============================================================
   SMOOTH ANCHOR SCROLL
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   OFFER CARDS — mouse-tracking glow
   ============================================================ */
function initOfferGlow() {
  document.querySelectorAll('.offer-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width)  * 100;
      const y = ((e.clientY - r.top)  / r.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201,168,76,.1), rgba(255,255,255,.03) 50%, transparent)`;
    });
    card.addEventListener('mouseleave', () => { card.style.background = ''; });
  });
}

/* ============================================================
   STAT COUNTER ANIMATION
   ============================================================ */
function initCounters() {
  const stats = document.querySelectorAll('.stat-n');
  const obs   = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el   = e.target;
      const text = el.textContent;
      const num  = parseFloat(text.replace(/[^0-9.]/g, ''));
      if (isNaN(num)) return;
      const suffix = text.replace(/[0-9.]/g, '');
      let cur = 0;
      const step = num / 60;
      const tick = () => {
        cur += step;
        if (cur >= num) { el.textContent = text; return; }
        el.textContent = (Number.isInteger(num) ? Math.floor(cur) : cur.toFixed(1)) + suffix;
        requestAnimationFrame(tick);
      };
      tick();
      obs.unobserve(el);
    });
  }, { threshold: .5 });
  stats.forEach(s => obs.observe(s));
}

/* ============================================================
   NEWSLETTER FORM
   ============================================================ */
function initNewsletter() {
  const btn   = document.getElementById('newsletterBtn');
  const input = document.getElementById('newsletterEmail');
  const msg   = document.getElementById('newsletterMsg');
  if (!btn || !input) return;
  btn.addEventListener('click', () => {
    if (!isEmail(input.value.trim())) {
      if (msg) { msg.style.color = '#e74c3c'; msg.textContent = 'Please enter a valid email.'; }
      return;
    }
    input.disabled = true;
    btn.textContent = '✓';
    btn.style.background = '#3d8b5d';
    if (msg) { msg.style.color = 'var(--gold)'; msg.textContent = 'Subscribed! Thank you.'; }
  });
}

/* ============================================================
   LOADING SCREEN
   ============================================================ */
function initLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('loader');
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 700);
    }, 2500);
  });
}

/* ============================================================
   PARTICLE CANVAS — floating gold/white dust
   ============================================================ */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.8 + .3;
      this.alpha = Math.random() * .3 + .04;
      this.vx = (Math.random() - .5) * .28;
      this.vy = -(Math.random() * .35 + .08);
      this.life = 0;
      this.maxLife = Math.random() * 320 + 200;
      this.gold = Math.random() > .45;
    }
    update() { this.x += this.vx; this.y += this.vy; this.life++; if (this.y < -10 || this.life > this.maxLife) this.reset(); }
    draw() {
      const p = this.life / this.maxLife;
      const fade = p < .1 ? p * 10 : p > .8 ? (1 - p) * 5 : 1;
      ctx.save();
      ctx.globalAlpha = this.alpha * fade;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.gold ? '#c9a84c' : '#ffffff';
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 130; i++) {
    const p = new Particle(); p.life = Math.random() * p.maxLife; particles.push(p);
  }

  function loop() { ctx.clearRect(0, 0, W, H); particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(loop); }
  loop();
}

/* ============================================================
   HERO CANVAS — liquid fire + ice shards
   ============================================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, t = 0;

  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', () => { resize(); }, { passive: true });

  function drawBlob(cx, cy, r, color, t, phase) {
    ctx.save(); ctx.globalAlpha = .16;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath();
    const pts = 7;
    for (let i = 0; i <= pts; i++) {
      const angle = (i / pts) * Math.PI * 2 + phase;
      const wave  = 1 + .28 * Math.sin(t * .8 + i * 1.5);
      const x = cx + Math.cos(angle) * r * wave;
      const y = cy + Math.sin(angle) * r * wave;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  const shards = Array.from({ length: 20 }, () => ({
    x: Math.random() * 1200, y: Math.random() * 800,
    w: Math.random() * 55 + 18, h: Math.random() * 38 + 14,
    r: Math.random() * Math.PI * 2, vr: (Math.random() - .5) * .004,
    vy: Math.random() * .28 + .08, alpha: Math.random() * .1 + .03
  }));

  function drawShards() {
    shards.forEach(s => {
      ctx.save(); ctx.globalAlpha = s.alpha; ctx.translate(s.x, s.y); ctx.rotate(s.r);
      const g = ctx.createLinearGradient(-s.w/2, -s.h/2, s.w/2, s.h/2);
      g.addColorStop(0, 'rgba(201,168,76,.75)'); g.addColorStop(.5, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(201,168,76,.2)');
      ctx.fillStyle = g; ctx.strokeStyle = 'rgba(201,168,76,.35)'; ctx.lineWidth = .5;
      roundRect(ctx, -s.w/2, -s.h/2, s.w, s.h, 4); ctx.fill(); ctx.stroke(); ctx.restore();
      s.y += s.vy; s.r += s.vr; s.x += Math.sin(t * .3 + s.x) * .12;
      if (s.y > H + 50) { s.y = -50; s.x = Math.random() * W; }
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x+r,y);
    ctx.lineTo(x+w-r,y); ctx.arcTo(x+w,y,x+w,y+r,r);
    ctx.lineTo(x+w,y+h-r); ctx.arcTo(x+w,y+h,x+w-r,y+h,r);
    ctx.lineTo(x+r,y+h); ctx.arcTo(x,y+h,x,y+h-r,r);
    ctx.lineTo(x,y+r); ctx.arcTo(x,y,x+r,y,r); ctx.closePath();
  }

  function frame() {
    ctx.clearRect(0, 0, W, H); t += .011;
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#060406'); bg.addColorStop(.5, '#0d0a04'); bg.addColorStop(1, '#080408');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    drawBlob(W*.3 + Math.sin(t*.5)*60,  H*.4 + Math.cos(t*.4)*40, 320, '#c9a84c', t, 0);
    drawBlob(W*.7 + Math.sin(t*.4+1)*80, H*.5 + Math.cos(t*.3)*50, 280, '#8a4a0a', t, 1.5);
    drawBlob(W*.5,                        H*.6 + Math.sin(t*.6)*30, 200, '#c9a84c', t, 3);
    drawBlob(W*.1 + Math.sin(t*.35)*40,  H*.7,                      180, '#5c3600', t, .8);
    drawBlob(W*.9,                        H*.3 + Math.cos(t*.45)*60, 200, '#c9a84c', t, 2.2);
    drawShards();
    for (let i = 0; i < 5; i++) {
      const xOff = W * (i / 4);
      ctx.save(); ctx.globalAlpha = .035; ctx.strokeStyle = '#c9a84c'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(xOff, 0);
      for (let y = 0; y < H; y += 8) ctx.lineTo(xOff + Math.sin(t*.5 + y*.02 + i)*28, y);
      ctx.stroke(); ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  frame();
}

/* ============================================================
   BUTTON RIPPLE
   ============================================================ */
function initRipple() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-gold, .btn-gold-sm');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%; background:rgba(255,255,255,.32);
      width:10px; height:10px; pointer-events:none; transform:scale(0);
      animation:rippleAnim .6s ease forwards;
      left:${e.clientX - r.left - 5}px; top:${e.clientY - r.top - 5}px;`;
    btn.style.position = 'relative'; btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
  // Inject keyframes once
  const s = document.createElement('style');
  s.textContent = '@keyframes rippleAnim{to{transform:scale(28);opacity:0}}';
  document.head.appendChild(s);
}

/* ============================================================
   INIT — DOMContentLoaded
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initParticles();
  initHeroCanvas();
  initNavbar();
  initScrollTop();
  initParallax();
  initSmoothScroll();
  initMenuFilters();
  wireReserveButtons();
  initModalReservationForm();
  initSectionReservationForm();
  initGallery();
  initCarousel();
  initOfferGlow();
  initCounters();
  initNewsletter();
  initRipple();
  observeScrollReveal();

  // Start tilt observer
  tiltObserver.observe(document.getElementById('menuGrid'), { childList: true });

  // MutationObserver for scroll-reveal on dynamically added cards
  const srObs = new MutationObserver(() => observeScrollReveal());
  srObs.observe(document.getElementById('menuGrid'), { childList: true });
});

console.log('%cAURUM Fine Dining v2.0 🍽️ — Fully Interactive', 'color:#c9a84c;font-family:Georgia,serif;font-size:14px;');