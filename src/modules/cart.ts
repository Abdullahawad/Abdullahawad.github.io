import { getLang, onLanguageChange } from './theme';

interface CartItem {
  name: string;
  price: number;
  qty: number;
}

const CART_STORAGE_KEY = 'WL_CART_ITEMS';
let cartItems: CartItem[] = [];
let whatsappNumber = '9677772846289';
let isCartOpen = false;

export function initCart(waNum: string): void {
  if (waNum) whatsappNumber = waNum;

  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      cartItems = JSON.parse(saved);
    }
  } catch {
    cartItems = [];
  }

  renderCartItems();

  onLanguageChange(() => {
    renderCartItems();
  });

  window.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape' && isCartOpen) {
      closeCart();
    }
  });
}

function saveCart(): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  } catch {}
}

export function openCart(): void {
  isCartOpen = true;
  document.getElementById('cart-drawer')?.classList.add('is-open');
  document.getElementById('cart-backdrop')?.classList.add('is-open');
}

export function closeCart(): void {
  isCartOpen = false;
  document.getElementById('cart-drawer')?.classList.remove('is-open');
  document.getElementById('cart-backdrop')?.classList.remove('is-open');
}

export function toggleCart(): void {
  if (isCartOpen) {
    closeCart();
  } else {
    openCart();
  }
}

function renderCartItems(): void {
  const totalCount = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

  const badge = document.getElementById('cart-badge');
  const drawerCount = document.getElementById('cart-drawer-count');
  const list = document.getElementById('cart-list');
  const summaryRow = document.getElementById('cart-summary-row');
  const totalLabel = document.getElementById('cart-total-label');
  const totalVal = document.getElementById('cart-total-val');

  if (badge) badge.innerText = String(totalCount);
  if (drawerCount) drawerCount.innerText = String(totalCount);
  if (totalLabel) totalLabel.innerText = getLang() === 'ar' ? 'الإجمالي' : 'Total';
  if (totalVal) totalVal.innerText = `$${totalPrice}`;

  if (!list) return;

  if (cartItems.length === 0) {
    summaryRow?.classList.replace('flex', 'hidden');
    const emptyMsg = getLang() === 'ar'
      ? 'سلّتك فارغة. أضف منتجًا من المتجر ليظهر هنا.'
      : 'Your cart is empty. Add a product from the store.';
    list.innerHTML = `<p class="opacity-60 text-center py-10" data-i18n="store.cartEmpty">${emptyMsg}</p>`;
    return;
  }

  summaryRow?.classList.replace('hidden', 'flex');

  list.innerHTML = cartItems.map((c, idx) => `
    <div class="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex justify-between items-center gap-3">
        <div class="min-w-0 flex-1">
            <b class="block truncate text-xs">${c.name}</b>
            <span class="v-mono text-[11px] text-[#ff7530] font-bold">$${c.price} × ${c.qty || 1}</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-dec-cart="${idx}" class="w-6 h-6 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-xs font-bold">−</button>
            <span class="v-mono text-xs w-4 text-center font-bold">${c.qty || 1}</span>
            <button type="button" data-inc-cart="${idx}" class="w-6 h-6 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-xs font-bold">+</button>
            <button type="button" data-remove-cart="${idx}" class="w-6 h-6 rounded-full bg-red-500/10 hover:bg-red-500/25 text-red-400 flex items-center justify-center text-xs ms-1" title="Remove">✕</button>
        </div>
    </div>
  `).join('');

  list.querySelectorAll<HTMLButtonElement>('[data-inc-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.incCart || '0', 10);
      if (cartItems[i]) {
        cartItems[i].qty = (cartItems[i].qty || 1) + 1;
        saveCart();
        renderCartItems();
      }
    });
  });

  list.querySelectorAll<HTMLButtonElement>('[data-dec-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.decCart || '0', 10);
      if (cartItems[i]) {
        if ((cartItems[i].qty || 1) > 1) {
          cartItems[i].qty -= 1;
        } else {
          cartItems.splice(i, 1);
        }
        saveCart();
        renderCartItems();
      }
    });
  });

  list.querySelectorAll<HTMLButtonElement>('[data-remove-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.removeCart || '0', 10);
      cartItems.splice(i, 1);
      saveCart();
      renderCartItems();
    });
  });
}

export function addToCart(name: string, price: number): void {
  const existing = cartItems.find(item => item.name === name);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cartItems.push({ name, price, qty: 1 });
  }
  saveCart();
  renderCartItems();
  openCart();
}

export function checkoutWhatsApp(): void {
  if (!cartItems.length) {
    document.getElementById('home-store')?.scrollIntoView({ behavior: 'smooth' });
    closeCart();
    return;
  }
  const lang = getLang();
  const total = cartItems.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
  const itemsFormatted = cartItems.map(c => `${c.name} (x${c.qty || 1})`).join(' + ');
  const text = lang === 'ar'
    ? `مرحباً، أود شراء المنتجات الرقمية التالية من متجر PROSIDE: (${itemsFormatted}) — الإجمالي: $${total}`
    : `Hello, I would like to purchase from PROSIDE Store: (${itemsFormatted}) — Total: $${total}`;
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
}
