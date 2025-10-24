import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'sushi_cart_v1';

const CartContext = createContext(null);

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      // ignore
    }
  }, [items]);

  // Simple toast inside the provider so any component that calls addItem
  // results in a small transient notification.
  const [toast, setToast] = useState({ message: '', visible: false });
  const showToast = (message, duration = 3000) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast({ message: '', visible: false }), duration);
  };

  const addItem = (product, quantity = 1) => {
    // allow adding the same product multiple times if customizations or note differ
    const normalize = (p) => ({
      id: p.id,
      customizations: JSON.stringify(p.customizations || []),
      note: (p.note || '')
    });

    const candidate = normalize(product);
    const existing = items.find(i => {
      const n = normalize(i);
      return n.id === candidate.id && n.customizations === candidate.customizations && n.note === candidate.note;
    });

    if (existing) {
      showToast(`${product.name} is already in your cart`);
      return false;
    }

    const toAdd = { ...product, quantity, customizations: product.customizations || [], note: product.note || '' };
    setItems(prev => [{ ...toAdd }, ...prev]);
    showToast(`${product.name} added to cart`);
    return true;
  };

  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id));

  const updateQuantity = (id, quantity) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(0, quantity) } : i).filter(i => i.quantity > 0));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    showToast,
  };

  return (
    <CartContext.Provider value={value}>
      {children}

      {/* Toast UI (rendered inside the provider so it's global) */}
      {toast.visible && (
        <div style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 9999 }}>
          <div style={{ background: '#222', color: 'white', padding: '12px 16px', borderRadius: 8, boxShadow: '0 6px 18px rgba(0,0,0,0.15)' }}>
            {toast.message}
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export default CartContext;
