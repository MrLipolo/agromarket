import { createContext, useContext, useEffect, useMemo, useState } from 'react';

/* eslint-disable react-refresh/only-export-components */

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));
  useEffect(() => localStorage.setItem('cart', JSON.stringify(items)), [items]);
  const value = useMemo(() => ({
    items,
    add(product) {
      setItems((current) => {
        const found = current.find((item) => item.id === product.id);
        if (Number(product.stock || 0) < 1 || (found && found.quantity >= product.stock)) return current;
        return found ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
          : [...current, { ...product, quantity: 1 }];
      });
    },
    setQuantity(id, quantity) {
      setItems((current) => quantity < 1 ? current.filter((item) => item.id !== id)
        : current.map((item) => item.id === id ? { ...item, quantity: Math.min(quantity, Number(item.stock || 0)) } : item));
    },
    remove(id) { setItems((current) => current.filter((item) => item.id !== id)); },
    clear() { setItems([]); },
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart должен вызываться внутри CartProvider');
  return context;
}
