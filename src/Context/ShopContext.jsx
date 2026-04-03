import React, { createContext, useState, useEffect } from 'react';
import all_product_local from '../Components/Assets/all_product';
import api from '../api/api';

export const ShopContext = createContext(null);

const getDefaultCart = (products) => {
  const cart = {};
  products.forEach(p => { cart[p.id] = 0; });
  return cart;
};

const ShopContextProvider = ({ children }) => {
  const [all_product, setAllProduct] = useState(all_product_local);
  const [cartItems, setCartItems]     = useState(getDefaultCart(all_product_local));
  const [user, setUser]               = useState(null);
  const [token, setToken]             = useState(localStorage.getItem('token') || '');
  const [loading, setLoading]         = useState(false);

  // Load products from API (fallback to local if API unavailable)
  useEffect(() => {
    api.getProducts()
      .then(data => { if (Array.isArray(data) && data.length) setAllProduct(data); })
      .catch(() => {}); // silently use local data
  }, []);

  // Restore session on mount
  useEffect(() => {
    if (!token) return;
    api.getMe()
      .then(u => {
        if (u._id) {
          setUser(u);
          // load server cart
          api.getCart().then(cart => {
            if (cart && typeof cart === 'object') setCartItems(cart);
          }).catch(() => {});
        }
      })
      .catch(() => { logout(); });
  }, [token]);

  // ── Auth ──
  const register = async (name, email, password) => {
    setLoading(true);
    const res = await api.register({ name, email, password });
    setLoading(false);
    if (res.token) {
      localStorage.setItem('token', res.token);
      setToken(res.token);
      setUser(res.user);
      // sync local cart to server
      await api.syncCart(cartItems).catch(() => {});
    }
    return res;
  };

  const login = async (email, password) => {
    setLoading(true);
    const res = await api.login({ email, password });
    setLoading(false);
    if (res.token) {
      localStorage.setItem('token', res.token);
      setToken(res.token);
      setUser(res.user);
      // merge server cart
      const serverCart = await api.getCart().catch(() => null);
      if (serverCart && typeof serverCart === 'object') setCartItems(serverCart);
    }
    return res;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    setCartItems(getDefaultCart(all_product));
  };

  // ── Cart ──
  const addToCart = async (itemId) => {
    setCartItems(prev => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
    if (token) await api.addToCart(itemId).catch(() => {});
  };

  const removeFromCart = async (itemId) => {
    setCartItems(prev => ({ ...prev, [itemId]: Math.max((prev[itemId] || 0) - 1, 0) }));
    if (token) await api.removeFromCart(itemId).catch(() => {});
  };

  const getTotalCartAmount = () =>
    all_product.reduce((total, p) => total + p.new_price * (cartItems[p.id] || 0), 0);

  const getTotalCartItems = () =>
    Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);

  return (
    <ShopContext.Provider value={{
      all_product, cartItems, setCartItems,
      addToCart, removeFromCart,
      getTotalCartAmount, getTotalCartItems,
      user, token, login, register, logout, loading,
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
