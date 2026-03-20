const CART_STORAGE_KEY = 'cart_items';
const CART_EVENT = 'cart:changed';

const notifyCartChange = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CART_EVENT));
  }
};

const safeParse = (value) => {
  try {
    return JSON.parse(value);
  } catch (_error) {
    return null;
  }
};

const normalizePrice = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Number(parsed.toFixed(2)) : 0;
};

const saveItems = (items) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  notifyCartChange();
};

export const getCartItems = () => {
  const raw = localStorage.getItem(CART_STORAGE_KEY);
  if (!raw) return [];

  const parsed = safeParse(raw);
  if (!Array.isArray(parsed)) {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  }

  return parsed;
};

export const addToCart = (product, quantity = 1) => {
  if (!product?.id) return;

  const items = getCartItems();
  const existing = items.find((item) => item.productId === product.id);
  const qtyToAdd = Math.max(Number(quantity || 1), 1);

  if (existing) {
    existing.quantity += qtyToAdd;
    saveItems(items);
    return;
  }

  items.push({
    productId: product.id,
    title: product.title || 'Produto',
    price: normalizePrice(product.price),
    imageUrl: product.images?.[0]?.url || '',
    quantity: qtyToAdd,
    ownerName: product.owner?.name || 'Escobar Store'
  });

  saveItems(items);
};

export const removeFromCart = (productId) => {
  const nextItems = getCartItems().filter((item) => item.productId !== productId);
  saveItems(nextItems);
};

export const updateCartQuantity = (productId, quantity) => {
  const nextQuantity = Math.max(Number(quantity || 1), 1);
  const items = getCartItems().map((item) =>
    item.productId === productId
      ? {
          ...item,
          quantity: nextQuantity
        }
      : item
  );

  saveItems(items);
};

export const clearCart = () => {
  localStorage.removeItem(CART_STORAGE_KEY);
  notifyCartChange();
};

export const getCartTotal = () =>
  getCartItems().reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0);

export const subscribeCartChanges = (callback) => {
  const handler = () => callback(getCartItems());

  window.addEventListener('storage', handler);
  window.addEventListener(CART_EVENT, handler);

  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(CART_EVENT, handler);
  };
};
