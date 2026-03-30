// ─── DATA LAYER ─────────────────────────────────────────────────────────────
const DB = {
  get: (k) => JSON.parse(localStorage.getItem('ue_' + k) || 'null'),
  set: (k, v) => localStorage.setItem('ue_' + k, JSON.stringify(v)),
  push: (k, v) => {
    const a = DB.get(k) || [];
    a.push(v);
    DB.set(k, a);
    return v;
  },
  update: (k, id, patch) => {
    const a = DB.get(k) || [];
    const i = a.findIndex((x) => x.id === id);
    if (i > -1) {
      a[i] = { ...a[i], ...patch };
      DB.set(k, a);
      return a[i];
    }
    return null;
  },
  delete: (k, id) => {
    const a = (DB.get(k) || []).filter((x) => x.id !== id);
    DB.set(k, a);
  },
  id: () => Date.now() + '-' + Math.random().toString(36).slice(2, 7),
};

// ─── SEED DATA ───────────────────────────────────────────────────────────────
function seedData() {
  if (!DB.get('seeded')) {
    DB.set('users', [
      {
        id: 'u1',
        name: 'Muhereza Daniel',
        email: 'kba9323@students.bbuc.ac.ug',
        password: 'pass123',
        sid: 'S24/BBUC/BSIT/001',
        hostel: 'Top View Hostel',
        phone: '+256 770 111 222',
      },
      {
        id: 'u2',
        name: 'Nakato Melon',
        email: 'kba1234@students.bbuc.ac.ug',
        password: 'pass456',
        sid: 'S24/BBUC/BSIT/002',
        hostel: 'Merabu Hostel',
        phone: '+256 750 333 444',
      },
    ]);
    DB.set('restaurants', [
      {
        id: 'r1',
        name: 'MoonLight Canteen',
        category: 'Campus Canteen',
        location: 'Block A',
        hours: '7AM - 9PM',
        fee: 1000,
        emoji: '🍽️',
        open: true,
      },
      {
        id: 'r2',
        name: 'Maama Brenda Café',
        category: 'Café',
        location: 'Guild Area',
        hours: '8AM - 8PM',
        fee: 1000,
        emoji: '☕',
        open: true,
      },
      {
        id: 'r3',
        name: 'Jimmy House',
        category: 'All-day Dining',
        location: 'Near L7',
        hours: '11AM - 7PM',
        fee: 1000,
        emoji: '🥩',
        open: true,
      },
      {
        id: 'r4',
        name: 'Campus Juice Palace',
        category: 'Juice point',
        location: 'Near Paula’s stationary',
        hours: '9AM - 6PM',
        fee: 1000,
        emoji: '🧃',
        open: false,
      },
    ]);
    DB.set('meals', [
      {
        id: 'm1',
        name: 'Matooke & Beef',
        restaurant: 'r1',
        category: 'Main Dish',
        price: 5000,
        desc: 'Soft steamed banana with rich beef',
        emoji: '🍚',
        available: 'yes',
      },
      {
        id: 'm2',
        name: 'Beans & Posho',
        restaurant: 'r1',
        category: 'Main Dish',
        price: 3500,
        desc: 'Classic student staple',
        emoji: '🧆',
        available: 'yes',
      },
      {
        id: 'm3',
        name: 'Chapati & Egg',
        restaurant: 'r2',
        category: 'Breakfast',
        price: 2500,
        desc: 'Freshly rolled chapati with fried egg',
        emoji: '🥚',
        available: 'yes',
      },
      {
        id: 'm4',
        name: 'Chicken Sandwich',
        restaurant: 'r2',
        category: 'Snacks',
        price: 4500,
        desc: 'Grilled chicken in toasted bread',
        emoji: '🍗',
        available: 'yes',
      },
      {
        id: 'm5',
        name: 'Grilled Tilapia',
        restaurant: 'r3',
        category: 'Main Dish',
        price: 8000,
        desc: 'Fresh tilapia grilled with spices',
        emoji: '🐡',
        available: 'yes',
      },
      {
        id: 'm6',
        name: 'Fresh Passion Juice',
        restaurant: 'r4',
        category: 'Beverages',
        price: 2000,
        desc: 'Blended fresh passion fruit',
        emoji: '🥤',
        available: 'yes',
      },
      {
        id: 'm7',
        name: 'Millet Porridge',
        restaurant: 'r1',
        category: 'Breakfast',
        price: 1500,
        desc: 'Warm millet porridge, served sweet or salty',
        emoji: '🥛',
        available: 'yes',
      },
      {
        id: 'm8',
        name: 'Milk Tea',
        restaurant: 'r1',
        category: 'Breakfast',
        price: 1500,
        desc: 'Warm milk tea, served with or without sugar and snacks',
        emoji: '🥛',
        available: 'yes',
      },
      {
        id: 'm9',
        name: 'Special Pilao',
        restaurant: 'r3',
        category: 'Specials',
        price: 7000,
        desc: 'Friday special aromatic pilau',
        emoji: '🍛',
        available: 'yes',
      },
    ]);
    DB.set('orders', [
      {
        id: 'o1',
        userId: 'u1',
        meal: 'm1',
        qty: 1,
        location: 'Freedom Hall',
        payment: 'MTN MoMo',
        notes: 'Extra sauce please',
        status: 'Delivered',
        time: Date.now() - 3600000,
      },
      {
        id: 'o2',
        userId: 'u1',
        meal: 'm3',
        qty: 2,
        location: 'Freedom Hall',
        payment: 'Cash on Delivery',
        notes: '',
        status: 'Delivered',
        time: Date.now() - 7200000,
      },
      {
        id: 'o3',
        userId: 'u2',
        meal: 'm5',
        qty: 1,
        location: 'Grace Hostel',
        payment: 'Airtel Money',
        notes: '',
        status: 'Pending',
        time: Date.now() - 900000,
      },
      {
        id: 'o4',
        userId: 'u1',
        meal: 'm4',
        qty: 1,
        location: 'Library',
        payment: 'MTN MoMo',
        notes: 'No mayo',
        status: 'Preparing',
        time: Date.now() - 1800000,
      },
    ]);
    DB.set('seeded', true);
  }
}

// ─── AUTH ────────────────────────────────────────────────────────────────────
let currentUser = null;
let orderTabMode = 'all';

function switchTab(tab) {
  document.getElementById('tab-login').style.display =
    tab === 'login' ? 'block' : 'none';
  document.getElementById('tab-register').style.display =
    tab === 'register' ? 'block' : 'none';
  document
    .querySelectorAll('.auth-tab')
    .forEach((el, i) =>
      el.classList.toggle('active', i === (tab === 'login' ? 0 : 1)),
    );
}
function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  const users = DB.get('users') || [];
  const user = users.find((u) => u.email === email && u.password === pass);
  if (!user) return toast('Invalid email or password', 'error');
  currentUser = user;
  DB.set('session', user.id);
  launchApp();
}
function handleRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const sid = document.getElementById('reg-sid').value.trim();
  const hostel = document.getElementById('reg-hostel').value;
  const pass = document.getElementById('reg-pass').value;
  if (!name || !email || !sid || !hostel || !pass)
    return toast('Please fill all fields', 'error');
  if (pass.length < 6)
    return toast('Password must be at least 6 characters', 'error');
  const users = DB.get('users') || [];
  if (users.find((u) => u.email === email))
    return toast('Email already registered', 'error');
  const user = {
    id: DB.id(),
    name,
    email,
    sid,
    hostel,
    phone: '',
    password: pass,
  };
  users.push(user);
  DB.set('users', users);
  currentUser = user;
  DB.set('session', user.id);
  toast(`Welcome, ${name}! 🎉`);
  launchApp();
}
function handleLogout() {
  DB.set('session', null);
  currentUser = null;
  document.getElementById('app').style.display = 'none';
  document.getElementById('auth-screen').style.display = 'flex';
  toast('Signed out successfully');
}
function restoreSession() {
  const sid = DB.get('session');
  if (!sid) return;
  const user = (DB.get('users') || []).find((u) => u.id === sid);
  if (user) {
    currentUser = user;
    launchApp();
  }
}

// ─── APP ─────────────────────────────────────────────────────────────────────
function launchApp() {
  document.getElementById('auth-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  const initials = currentUser.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  document.getElementById('nav-avatar').textContent = initials;
  updateGreeting();
  navigate('dashboard');
  populateMealRestFilter();
}
function navigate(page) {
  document
    .querySelectorAll('.page')
    .forEach((p) => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document
    .querySelectorAll('.nav-link')
    .forEach((el) => el.classList.toggle('active', el.dataset.page === page));
  document
    .querySelectorAll('.mobile-nav-link')
    .forEach((el) => el.classList.toggle('active', el.dataset.mob === page));
  if (page === 'dashboard') renderDashboard();
  if (page === 'restaurants') renderRestaurants();
  if (page === 'menu') {
    populateMealRestFilter();
    renderMeals();
  }
  if (page === 'orders') {
    populateOrderMealSelect();
    renderOrders();
  }
  if (page === 'profile') renderProfile();
}
function toggleMenu() {
  const h = document.getElementById('hamburger'),
    m = document.getElementById('mobile-menu');
  h.classList.toggle('open');
  m.classList.toggle('open');
}
function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobile-menu').classList.remove('open');
}
function updateGreeting() {
  const hr = new Date().getHours();
  const g =
    hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('greet-msg').textContent =
    g + ` 👋, ${currentUser.name.split(' ')[0]}!`;
  document.getElementById('greet-sub').textContent =
    new Date().toLocaleDateString('en-UG', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function renderDashboard() {
  const orders = DB.get('orders') || [];
  const myOrders = orders.filter((o) => o.userId === currentUser.id);
  const meals = DB.get('meals') || [];
  document.getElementById('stat-orders').textContent = myOrders.length;
  document.getElementById('stat-pending').textContent = myOrders.filter(
    (o) => o.status === 'Pending' || o.status === 'Preparing',
  ).length;
  document.getElementById('stat-delivered').textContent = myOrders.filter(
    (o) => o.status === 'Delivered',
  ).length;
  const spent = myOrders
    .filter((o) => o.status === 'Delivered')
    .reduce((s, o) => {
      const m = meals.find((m) => m.id === o.meal);
      return s + (m ? (m.price + 1000) * o.qty : 0);
    }, 0);
  document.getElementById('stat-spent').textContent =
    spent > 999 ? (spent / 1000).toFixed(0) + 'k' : spent;

  const recentEl = document.getElementById('dash-recent-orders');
  const recent = [...myOrders].sort((a, b) => b.time - a.time).slice(0, 4);
  if (!recent.length) {
    recentEl.innerHTML =
      '<div class="empty"><div class="empty-icon">📦</div><p>No orders yet</p></div>';
    return;
  }
  recentEl.innerHTML = recent
    .map((o) => {
      const m = meals.find((m) => m.id === o.meal);
      return `<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
      <span style="font-size:1.5rem">${m ? m.emoji : '🍱'}</span>
      <div style="flex:1"><div style="font-size:.88rem;font-weight:600">${m ? m.name : 'Unknown'}</div>
      <div style="font-size:.75rem;color:var(--muted)">${timeAgo(o.time)}</div></div>
      <span class="status ${o.status.toLowerCase()}">${o.status}</span>
    </div>`;
    })
    .join('');

  const quickEl = document.getElementById('dash-quick-picks');
  const top = (DB.get('meals') || [])
    .filter((m) => m.available === 'yes')
    .slice(0, 3);
  quickEl.innerHTML = top
    .map(
      (m) => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
      <span style="font-size:1.5rem">${m.emoji}</span>
      <div style="flex:1"><div style="font-size:.88rem;font-weight:600">${m.name}</div>
      <div style="font-size:.75rem;color:var(--y)">${fmt(m.price)}</div></div>
      <button class="btn btn-yellow btn-sm btn-icon" onclick="quickOrder('${m.id}')" title="Order now">🛒</button>
    </div>`,
    )
    .join('');
}

function quickOrder(mealId) {
  navigate('orders');
  setTimeout(() => {
    openOrderModal(null, mealId);
  }, 300);
}

// ─── RESTAURANTS ─────────────────────────────────────────────────────────────
function renderRestaurants() {
  const rests = DB.get('restaurants') || [];
  const q = (document.getElementById('rest-search').value || '').toLowerCase();
  const filtered = rests.filter(
    (r) =>
      r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q),
  );
  const el = document.getElementById('restaurant-grid');
  if (!filtered.length) {
    el.innerHTML =
      '<div class="empty"><div class="empty-icon">🍽️</div><p>No restaurants found</p></div>';
    return;
  }
  el.innerHTML = filtered
    .map(
      (r) => `
    <div class="restaurant-card">
      <div class="rest-banner" style="background:linear-gradient(135deg,#1B5E20,#2E7D32)">
        ${r.emoji}<span class="rest-badge">${r.open ? 'Open' : 'Closed'}</span>
      </div>
      <div class="rest-body">
        <div class="rest-name">${r.name}</div>
        <div class="rest-meta">
          <span>📍 ${r.location}</span>
          <span>🕐 ${r.hours}</span>
        </div>
        <div class="rest-meta" style="margin-bottom:12px">
          <span class="status ${r.open ? 'delivered' : 'cancelled'}">${r.category}</span>
          <span style="color:var(--y);font-weight:600">🛵 ${fmt(r.fee)}</span>
        </div>
        <div class="rest-actions">
          <button class="btn btn-secondary btn-sm" onclick="editRestaurant('${r.id}')">✏️ Edit</button>
          <button class="btn btn-danger btn-sm" onclick="confirmDelete('restaurant','${r.id}','${r.name}')">🗑️</button>
        </div>
      </div>
    </div>`,
    )
    .join('');
}
function openRestaurantModal(id) {
  document.getElementById('rest-modal-title').textContent = id
    ? '✏️ Edit Restaurant'
    : '🍽️ Add Restaurant';
  if (id) {
    const r = (DB.get('restaurants') || []).find((x) => x.id === id);
    if (r) {
      document.getElementById('rest-edit-id').value = id;
      document.getElementById('rest-name').value = r.name;
      document.getElementById('rest-cat').value = r.category;
      document.getElementById('rest-loc').value = r.location;
      document.getElementById('rest-hours').value = r.hours;
      document.getElementById('rest-fee').value = r.fee;
      document.getElementById('rest-emoji').value = r.emoji;
    }
  } else {
    document.getElementById('rest-edit-id').value = '';
    ['rest-name', 'rest-loc', 'rest-hours'].forEach(
      (id) => (document.getElementById(id).value = ''),
    );
    document.getElementById('rest-fee').value = 1000;
  }
  openModal('modal-restaurant');
}
function editRestaurant(id) {
  openRestaurantModal(id);
}
function saveRestaurant() {
  const id = document.getElementById('rest-edit-id').value;
  const data = {
    name: document.getElementById('rest-name').value.trim(),
    category: document.getElementById('rest-cat').value,
    location: document.getElementById('rest-loc').value.trim(),
    hours: document.getElementById('rest-hours').value.trim(),
    fee: parseInt(document.getElementById('rest-fee').value) || 1000,
    emoji: document.getElementById('rest-emoji').value,
    open: true,
  };
  if (!data.name) return toast('Restaurant name is required', 'error');
  if (id) {
    DB.update('restaurants', id, data);
    toast('Restaurant updated ✅');
  } else {
    DB.push('restaurants', { ...data, id: DB.id() });
    toast('Restaurant added 🍽️');
  }
  closeModal('modal-restaurant');
  renderRestaurants();
  populateMealRestFilter();
  populateOrderMealSelect();
}

// ─── MEALS ───────────────────────────────────────────────────────────────────
function populateMealRestFilter() {
  const rests = DB.get('restaurants') || [];
  ['meal-rest-filter', 'meal-rest-select'].forEach((selId) => {
    const sel = document.getElementById(selId);
    if (!sel) return;
    const cur = sel.value;
    sel.innerHTML =
      (selId === 'meal-rest-filter'
        ? '<option value="">All Restaurants</option>'
        : '') +
      rests
        .map((r) => `<option value="${r.id}">${r.emoji} ${r.name}</option>`)
        .join('');
    if (cur) sel.value = cur;
  });
}
function renderMeals() {
  const meals = DB.get('meals') || [];
  const rests = DB.get('restaurants') || [];
  const q = (document.getElementById('meal-search').value || '').toLowerCase();
  const cat = document.getElementById('meal-cat-filter').value;
  const restF = document.getElementById('meal-rest-filter').value;
  const filtered = meals.filter(
    (m) =>
      (m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)) &&
      (!cat || m.category === cat) &&
      (!restF || m.restaurant === restF),
  );
  const el = document.getElementById('meal-grid');
  if (!filtered.length) {
    el.innerHTML =
      '<div class="empty"><div class="empty-icon">🥗</div><p>No meals found</p></div>';
    return;
  }
  el.innerHTML = filtered
    .map((m) => {
      const r = rests.find((r) => r.id === m.restaurant);
      return `<div class="meal-card">
      <div class="meal-emoji">${m.emoji}</div>
      <div class="meal-body">
        <div class="meal-name">${m.name}</div>
        <div class="meal-price">${fmt(m.price)}</div>
        <div class="meal-cat">${m.category}</div>
        <div style="font-size:.75rem;color:var(--muted);margin-bottom:8px">${r ? r.emoji + ' ' + r.name : '—'}</div>
        <div style="font-size:.75rem;color:var(--muted);margin-bottom:10px">${m.desc}</div>
        <div class="meal-actions">
          <button class="btn btn-yellow btn-sm" onclick="quickOrder('${m.id}')">🛒 Order</button>
          <button class="btn btn-secondary btn-sm btn-icon" onclick="editMeal('${m.id}')">✏️</button>
          <button class="btn btn-danger btn-sm btn-icon" onclick="confirmDelete('meal','${m.id}','${m.name}')">🗑️</button>
        </div>
      </div>
    </div>`;
    })
    .join('');
}
function openMealModal(id) {
  populateMealRestFilter();
  document.getElementById('meal-modal-title').textContent = id
    ? '✏️ Edit Meal'
    : '🥗 Add Meal';
  if (id) {
    const m = (DB.get('meals') || []).find((x) => x.id === id);
    if (m) {
      document.getElementById('meal-edit-id').value = id;
      document.getElementById('meal-name').value = m.name;
      document.getElementById('meal-rest-select').value = m.restaurant;
      document.getElementById('meal-category').value = m.category;
      document.getElementById('meal-price').value = m.price;
      document.getElementById('meal-desc').value = m.desc;
      document.getElementById('meal-emoji').value = m.emoji;
      document.getElementById('meal-available').value = m.available;
    }
  } else {
    ['meal-edit-id', 'meal-name', 'meal-price', 'meal-desc'].forEach(
      (i) => (document.getElementById(i).value = ''),
    );
  }
  openModal('modal-meal');
}
function editMeal(id) {
  openMealModal(id);
}
function saveMeal() {
  const id = document.getElementById('meal-edit-id').value;
  const data = {
    name: document.getElementById('meal-name').value.trim(),
    restaurant: document.getElementById('meal-rest-select').value,
    category: document.getElementById('meal-category').value,
    price: parseInt(document.getElementById('meal-price').value) || 0,
    desc: document.getElementById('meal-desc').value.trim(),
    emoji: document.getElementById('meal-emoji').value,
    available: document.getElementById('meal-available').value,
  };
  if (!data.name || !data.price)
    return toast('Name and price are required', 'error');
  if (id) {
    DB.update('meals', id, data);
    toast('Meal updated ✅');
  } else {
    DB.push('meals', { ...data, id: DB.id() });
    toast('Meal added to menu 🥗');
  }
  closeModal('modal-meal');
  renderMeals();
  populateOrderMealSelect();
}

// ─── ORDERS ──────────────────────────────────────────────────────────────────
function setOrderTab(mode, el) {
  orderTabMode = mode;
  document
    .querySelectorAll('.pill-tabs .pill')
    .forEach((p) => p.classList.remove('active'));
  el.classList.add('active');
  renderOrders();
}
function populateOrderMealSelect() {
  const meals = DB.get('meals') || [];
  const rests = DB.get('restaurants') || [];
  const sel = document.getElementById('order-meal-select');
  if (!sel) return;
  sel.innerHTML = meals
    .filter((m) => m.available === 'yes')
    .map((m) => {
      const r = rests.find((r) => r.id === m.restaurant);
      return `<option value="${m.id}">${m.emoji} ${m.name} — ${fmt(m.price)} (${r ? r.name : '?'})</option>`;
    })
    .join('');
  updateOrderPrice();
}
function updateOrderPrice() {
  const sel = document.getElementById('order-meal-select');
  const qty = parseInt(document.getElementById('order-qty').value) || 1;
  if (!sel || !sel.value) return;
  const m = (DB.get('meals') || []).find((m) => m.id === sel.value);
  const r = m
    ? (DB.get('restaurants') || []).find((r) => r.id === m.restaurant)
    : null;
  const fee = r ? r.fee : 1000;
  const subtotal = m ? m.price * qty : 0;
  const total = subtotal + fee;
  document.getElementById('order-price-preview').innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="color:var(--muted)">Subtotal (×${qty})</span><span>${fmt(subtotal)}</span></div>
    <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="color:var(--muted)">Delivery Fee</span><span>${fmt(fee)}</span></div>
    <div style="display:flex;justify-content:space-between;font-weight:700;color:var(--y);margin-top:8px;padding-top:8px;border-top:1px solid var(--border)"><span>Total</span><span>${fmt(total)}</span></div>`;
}
function renderOrders() {
  const orders = DB.get('orders') || [];
  const meals = DB.get('meals') || [];
  const rests = DB.get('restaurants') || [];
  const q = (document.getElementById('order-search').value || '').toLowerCase();
  const statusF = document.getElementById('order-status-filter').value;
  let filtered = orders
    .filter((o) => {
      const m = meals.find((m) => m.id === o.meal);
      const match =
        (m ? m.name.toLowerCase() : '').includes(q) ||
        (o.location || '').toLowerCase().includes(q);
      const statusMatch = !statusF || o.status === statusF;
      const tabMatch = orderTabMode === 'all' || o.userId === currentUser.id;
      return match && statusMatch && tabMatch;
    })
    .sort((a, b) => b.time - a.time);
  const el = document.getElementById('order-list');
  if (!filtered.length) {
    el.innerHTML =
      '<div class="empty"><div class="empty-icon">📦</div><p>No orders found</p></div>';
    return;
  }
  const isOwner = (o) => o.userId === currentUser.id;
  el.innerHTML = filtered
    .map((o) => {
      const m = meals.find((m) => m.id === o.meal);
      const r = m ? rests.find((r) => r.id === m.restaurant) : null;
      const total = m ? m.price * o.qty + 1000 : 0;
      return `<div class="order-item">
      <div class="order-emoji">${m ? m.emoji : '🍱'}</div>
      <div class="order-info">
        <h4>${m ? m.name : 'Unknown'} ×${o.qty}</h4>
        <p>📍 ${o.location} · ${r ? r.name : '?'} · ${timeAgo(o.time)}${isOwner(o) ? '' : `&nbsp;<span class="status preparing">Other user</span>`}</p>
      </div>
      <div class="order-price">${fmt(total)}</div>
      <span class="status ${o.status.toLowerCase()}">${o.status}</span>
      <div style="display:flex;gap:6px;grid-column:span 4;justify-content:flex-end">
        <button class="btn btn-secondary btn-sm" onclick="viewOrderDetail('${o.id}')">👁 View</button>
        ${
          isOwner(o)
            ? `<button class="btn btn-secondary btn-sm" onclick="editOrder('${o.id}')">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="confirmDelete('order','${o.id}','this order')">🗑️</button>`
            : ''
        }
        ${isOwner(o) && o.status === 'Pending' ? `<button class="btn btn-secondary btn-sm" onclick="cancelOrder('${o.id}')">✖ Cancel</button>` : ''}
      </div>
    </div>`;
    })
    .join('');
}
function openOrderModal(id, presetMealId) {
  populateOrderMealSelect();
  document.getElementById('order-modal-title').textContent = id
    ? '✏️ Edit Order'
    : '🛒 Place New Order';
  if (id) {
    const o = (DB.get('orders') || []).find((x) => x.id === id);
    if (o) {
      document.getElementById('order-edit-id').value = id;
      document.getElementById('order-meal-select').value = o.meal;
      document.getElementById('order-location').value = o.location;
      document.getElementById('order-qty').value = o.qty;
      document.getElementById('order-notes').value = o.notes;
      document.getElementById('order-payment').value = o.payment;
    }
  } else {
    document.getElementById('order-edit-id').value = '';
    document.getElementById('order-qty').value = 1;
    document.getElementById('order-notes').value = '';
    if (presetMealId) {
      setTimeout(() => {
        const sel = document.getElementById('order-meal-select');
        if (sel) sel.value = presetMealId;
        updateOrderPrice();
      }, 50);
    }
  }
  updateOrderPrice();
  openModal('modal-order');
}
function editOrder(id) {
  openOrderModal(id);
}
function saveOrder() {
  const id = document.getElementById('order-edit-id').value;
  const mealId = document.getElementById('order-meal-select').value;
  const data = {
    meal: mealId,
    location: document.getElementById('order-location').value,
    qty: parseInt(document.getElementById('order-qty').value) || 1,
    notes: document.getElementById('order-notes').value.trim(),
    payment: document.getElementById('order-payment').value,
  };
  if (!data.meal) return toast('Please select a meal', 'error');
  if (id) {
    DB.update('orders', id, data);
    toast('Order updated ✅');
  } else {
    DB.push('orders', {
      ...data,
      id: DB.id(),
      userId: currentUser.id,
      status: 'Pending',
      time: Date.now(),
    });
    toast('Order placed! 🛒 Preparing soon…');
  }
  closeModal('modal-order');
  renderOrders();
  renderDashboard();
}
function cancelOrder(id) {
  DB.update('orders', id, { status: 'Cancelled' });
  toast('Order cancelled', 'warn');
  renderOrders();
  renderDashboard();
}
function viewOrderDetail(id) {
  const o = (DB.get('orders') || []).find((x) => x.id === id);
  const meals = DB.get('meals') || [];
  const rests = DB.get('restaurants') || [];
  if (!o) return;
  const m = meals.find((m) => m.id === o.meal);
  const r = m ? rests.find((r) => r.id === m.restaurant) : null;
  const total = m ? m.price * o.qty + 1000 : 0;
  const steps = [
    'Order Received',
    'Preparing',
    'Rider Assigned',
    'On the Way',
    'Delivered',
  ];
  const si = { Pending: 1, Preparing: 2, Delivered: 5, Cancelled: 0 };
  const done = si[o.status] || 1;
  const timelineHtml = steps
    .map(
      (s, i) => `
    <div class="timeline-item">
      <div class="timeline-dot" style="background:${i < done ? 'var(--g3)' : 'var(--border)'}"></div>
      <div class="timeline-text"><strong style="color:${i < done ? 'var(--text)' : 'var(--muted)'}">${s}</strong><span>${i < done ? 'Completed' : 'Pending'}</span></div>
    </div>`,
    )
    .join('');
  document.getElementById('order-detail-content').innerHTML = `
    <div style="text-align:center;font-size:3rem;margin-bottom:12px">${m ? m.emoji : '🍱'}</div>
    <div style="text-align:center;margin-bottom:20px">
      <div style="font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:700">${m ? m.name : 'Unknown'}</div>
      <div style="color:var(--muted);font-size:.85rem">${r ? r.name : ''}</div>
    </div>
    <div style="background:var(--card2);border-radius:10px;padding:14px;margin-bottom:18px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:.85rem">
        <div><span style="color:var(--muted)">Quantity</span><br><strong>×${o.qty}</strong></div>
        <div><span style="color:var(--muted)">Total</span><br><strong style="color:var(--y)">${fmt(total)}</strong></div>
        <div><span style="color:var(--muted)">Payment</span><br><strong>${o.payment}</strong></div>
        <div><span style="color:var(--muted)">Location</span><br><strong>${o.location}</strong></div>
      </div>
      ${o.notes ? `<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);font-size:.8rem;color:var(--muted)">📝 ${o.notes}</div>` : ''}
    </div>
    <h4 style="margin-bottom:12px;font-size:.9rem;color:var(--muted)">ORDER TIMELINE</h4>
    <div class="timeline">${timelineHtml}</div>`;
  openModal('modal-order-detail');
}

// ─── PROFILE ─────────────────────────────────────────────────────────────────
function renderProfile() {
  const u = currentUser;
  const initials = u.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  document.getElementById('profile-av').textContent = initials;
  document.getElementById('profile-name-display').textContent = u.name;
  document.getElementById('profile-email-display').textContent = u.email;
  document.getElementById('profile-sid-display').textContent = u.sid || '—';
  document.getElementById('edit-name').value = u.name;
  document.getElementById('edit-hostel').value = u.hostel || 'Freedom Hall';
  document.getElementById('edit-phone').value = u.phone || '';
  const orders = DB.get('orders') || [];
  const meals = DB.get('meals') || [];
  const myO = orders.filter((o) => o.userId === u.id);
  const delivered = myO.filter((o) => o.status === 'Delivered');
  const spent = delivered.reduce((s, o) => {
    const m = meals.find((m) => m.id === o.meal);
    return s + (m ? (m.price + 1000) * o.qty : 0);
  }, 0);
  document.getElementById('profile-stats').innerHTML = `
    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-text"><strong>Total Orders</strong><span>${myO.length} orders placed</span></div></div>
    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-text"><strong>Delivered</strong><span>${delivered.length} successfully delivered</span></div></div>
    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-text"><strong>Total Spent</strong><span>${fmt(spent)} on food</span></div></div>
    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-text"><strong>Hostel</strong><span>${u.hostel || 'Not set'}</span></div></div>
    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-text"><strong>Member Since</strong><span>2024 — BBUC Campus</span></div></div>`;
}
function saveProfile() {
  const name = document.getElementById('edit-name').value.trim();
  const hostel = document.getElementById('edit-hostel').value;
  const phone = document.getElementById('edit-phone').value.trim();
  if (!name) return toast('Name cannot be empty', 'error');
  const users = DB.get('users') || [];
  const i = users.findIndex((u) => u.id === currentUser.id);
  if (i > -1) {
    users[i] = { ...users[i], name, hostel, phone };
    DB.set('users', users);
    currentUser = users[i];
    DB.set('session', currentUser.id);
  }
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  document.getElementById('nav-avatar').textContent = initials;
  document.getElementById('greet-msg').textContent =
    `Hello 👋, ${name.split(' ')[0]}!`;
  toast('Profile saved ✅');
  renderProfile();
}

// ─── DELETE CONFIRM ──────────────────────────────────────────────────────────
function confirmDelete(type, id, label) {
  document.getElementById('confirm-title').textContent = `Delete "${label}"?`;
  document.getElementById('confirm-msg').textContent =
    type === 'order'
      ? 'This will remove the order from history.'
      : 'This action cannot be undone.';
  const btn = document.getElementById('confirm-ok-btn');
  btn.onclick = () => {
    doDelete(type, id);
    closeModal('modal-confirm');
  };
  openModal('modal-confirm');
}
function doDelete(type, id) {
  const key =
    type === 'restaurant'
      ? 'restaurants'
      : type === 'meal'
        ? 'meals'
        : 'orders';
  DB.delete(key, id);
  toast(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted`, 'warn');
  if (type === 'restaurant') {
    renderRestaurants();
    populateMealRestFilter();
  }
  if (type === 'meal') {
    renderMeals();
  }
  if (type === 'order') {
    renderOrders();
    renderDashboard();
  }
}

// ─── MODALS ──────────────────────────────────────────────────────────────────
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
document.querySelectorAll('.modal-overlay').forEach((el) =>
  el.addEventListener('click', (e) => {
    if (e.target === el) closeModal(el.id);
  }),
);

// ─── UTILS ───────────────────────────────────────────────────────────────────
function fmt(n) {
  return 'UGX ' + n.toLocaleString();
}
function timeAgo(ts) {
  const d = (Date.now() - ts) / 1000;
  if (d < 60) return 'Just now';
  if (d < 3600) return Math.floor(d / 60) + 'm ago';
  if (d < 86400) return Math.floor(d / 3600) + 'h ago';
  return Math.floor(d / 86400) + 'd ago';
}
function toast(msg, type = 'success') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(120%)';
    t.style.transition = '.3s';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

// ─── INIT ────────────────────────────────────────────────────────────────────
seedData();
restoreSession();
