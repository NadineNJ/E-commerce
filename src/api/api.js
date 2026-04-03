const BASE = 'http://localhost:5000/api';

const headers = () => ({
  'Content-Type': 'application/json',
  ...(localStorage.getItem('token') && {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  }),
});

const api = {
  // Auth
  register: (data) =>
    fetch(`${BASE}/auth/register`, { method: 'POST', headers: headers(), body: JSON.stringify(data) }).then(r => r.json()),

  login: (data) =>
    fetch(`${BASE}/auth/login`, { method: 'POST', headers: headers(), body: JSON.stringify(data) }).then(r => r.json()),

  getMe: () =>
    fetch(`${BASE}/auth/me`, { headers: headers() }).then(r => r.json()),

  // Products
  getProducts: (category) =>
    fetch(`${BASE}/products${category ? `?category=${category}` : ''}`, { headers: headers() }).then(r => r.json()),

  getNewProducts: () =>
    fetch(`${BASE}/products/new`, { headers: headers() }).then(r => r.json()),

  getPopularProducts: () =>
    fetch(`${BASE}/products/popular`, { headers: headers() }).then(r => r.json()),

  getProduct: (id) =>
    fetch(`${BASE}/products/${id}`, { headers: headers() }).then(r => r.json()),

  // Cart (authenticated)
  getCart: () =>
    fetch(`${BASE}/cart`, { headers: headers() }).then(r => r.json()),

  addToCart: (itemId) =>
    fetch(`${BASE}/cart/add`, { method: 'POST', headers: headers(), body: JSON.stringify({ itemId }) }).then(r => r.json()),

  removeFromCart: (itemId) =>
    fetch(`${BASE}/cart/remove`, { method: 'POST', headers: headers(), body: JSON.stringify({ itemId }) }).then(r => r.json()),

  syncCart: (cartData) =>
    fetch(`${BASE}/cart`, { method: 'PUT', headers: headers(), body: JSON.stringify({ cartData }) }).then(r => r.json()),

  // Orders
  placeOrder: (data) =>
    fetch(`${BASE}/orders`, { method: 'POST', headers: headers(), body: JSON.stringify(data) }).then(r => r.json()),

  getMyOrders: () =>
    fetch(`${BASE}/orders/my`, { headers: headers() }).then(r => r.json()),
  // Chat history
  getChatHistory: () =>
    fetch(`${BASE}/chat`, { headers: headers() }).then(r => r.json()),

  saveChatMessages: (messages) =>
    fetch(`${BASE}/chat`, { method: 'POST', headers: headers(), body: JSON.stringify({ messages }) }).then(r => r.json()),

  clearChatHistory: () =>
    fetch(`${BASE}/chat`, { method: 'DELETE', headers: headers() }).then(r => r.json()),
};

export default api;
