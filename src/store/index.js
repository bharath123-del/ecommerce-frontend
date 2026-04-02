import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('focopet_user') || 'null'),
  token: localStorage.getItem('focopet_token') || null,
  isAuthenticated: !!localStorage.getItem('focopet_token'),

  login: (user, token) => {
    localStorage.setItem('focopet_token', token);
    localStorage.setItem('focopet_user', JSON.stringify(user));
    set({ user, token, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('focopet_token');
    localStorage.removeItem('focopet_user');
    set({ user: null, token: null, isAuthenticated: false });
  },
}));

export const useCartStore = create((set, get) => ({
  items: [],
  total: 0,
  itemCount: 0,

  setCart: (items, total) => {
    set({ items, total, itemCount: items.reduce((sum, item) => sum + item.quantity, 0) });
  },

  clearCart: () => {
    set({ items: [], total: 0, itemCount: 0 });
  },

  // Local cart for non-authenticated users
  addToLocalCart: (product, quantity = 1) => {
    const { items } = get();
    const existing = items.find(i => i.product_id === product.id);
    let newItems;
    if (existing) {
      newItems = items.map(i =>
        i.product_id === product.id
          ? { ...i, quantity: i.quantity + quantity }
          : i
      );
    } else {
      newItems = [...items, {
        id: Date.now(),
        product_id: product.id,
        quantity,
        product,
      }];
    }
    const total = newItems.reduce((sum, i) => sum + i.quantity * (i.product?.discount_price || i.product?.price || 0), 0);
    set({ items: newItems, total: Math.round(total * 100) / 100, itemCount: newItems.reduce((sum, i) => sum + i.quantity, 0) });
  },

  removeFromLocalCart: (productId) => {
    const { items } = get();
    const newItems = items.filter(i => i.product_id !== productId);
    const total = newItems.reduce((sum, i) => sum + i.quantity * (i.product?.discount_price || i.product?.price || 0), 0);
    set({ items: newItems, total: Math.round(total * 100) / 100, itemCount: newItems.reduce((sum, i) => sum + i.quantity, 0) });
  },

  updateLocalQuantity: (productId, quantity) => {
    const { items } = get();
    if (quantity <= 0) {
      get().removeFromLocalCart(productId);
      return;
    }
    const newItems = items.map(i =>
      i.product_id === productId ? { ...i, quantity } : i
    );
    const total = newItems.reduce((sum, i) => sum + i.quantity * (i.product?.discount_price || i.product?.price || 0), 0);
    set({ items: newItems, total: Math.round(total * 100) / 100, itemCount: newItems.reduce((sum, i) => sum + i.quantity, 0) });
  },
}));
