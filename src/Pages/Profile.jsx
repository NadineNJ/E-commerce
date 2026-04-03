import React, { useContext, useState, useEffect } from 'react';
import './Profile.css';
import { ShopContext } from '../Context/ShopContext';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import api from '../api/api';
import Footer from '../Components/Footer/Footer';

const fmt = (n) => Number(n).toFixed(3) + ' DT';

const STATUS_LABELS = {
  pending:   { label: 'En attente',  color: '#f59e0b' },
  confirmed: { label: 'Confirmée',   color: '#3b82f6' },
  shipped:   { label: 'Expédiée',    color: '#8b5cf6' },
  delivered: { label: 'Livrée',      color: '#22c55e' },
  cancelled: { label: 'Annulée',     color: '#ef4444' },
};

const Profile = () => {
  const { user, logout } = useContext(ShopContext);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'info';

  const [orders, setOrders]     = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [form, setForm]         = useState({ name: '', email: '' });
  const [saved, setSaved]       = useState(false);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    setForm({ name: user.name || '', email: user.email || '' });
  }, [user, navigate]);

  useEffect(() => {
    if (activeTab !== 'orders') return;
    setOrdersLoading(true);
    api.getMyOrders()
      .then(data => { setOrders(Array.isArray(data) ? data : []); })
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));
  }, [activeTab]);

  const handleSave = (e) => {
    e.preventDefault();
    // optimistic — in a real app you'd call PATCH /api/auth/me
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (!user) return null;

  return (
    <div>
      <div className="profile-page">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          <div className="profile-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <p className="profile-sidebar-name">{user.name}</p>
          <p className="profile-sidebar-email">{user.email}</p>

          <nav className="profile-nav">
            <button
              className={`profile-nav-item ${activeTab === 'info' ? 'active' : ''}`}
              onClick={() => setSearchParams({ tab: 'info' })}
            >
              👤 Informations personnelles
            </button>
            <button
              className={`profile-nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setSearchParams({ tab: 'orders' })}
            >
              📦 Mes commandes
            </button>
          </nav>

          <button className="profile-logout-btn" onClick={() => { logout(); navigate('/'); }}>
            🚪 Se déconnecter
          </button>
        </aside>

        {/* Main content */}
        <main className="profile-main">

          {/* ── Personal info tab ── */}
          {activeTab === 'info' && (
            <div className="profile-section">
              <h2>Informations personnelles</h2>
              <form className="profile-form" onSubmit={handleSave}>
                <div className="profile-form-group">
                  <label>Nom complet</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="profile-form-group">
                  <label>Adresse e-mail</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="profile-form-group">
                  <label>Nouveau mot de passe</label>
                  <input type="password" placeholder="Laisser vide pour ne pas changer" />
                </div>
                <div className="profile-form-group">
                  <label>Confirmer le mot de passe</label>
                  <input type="password" placeholder="Confirmer le nouveau mot de passe" />
                </div>
                <button type="submit" className="profile-save-btn">
                  {saved ? '✓ Enregistré !' : 'Enregistrer les modifications'}
                </button>
              </form>

              <div className="profile-stats">
                <div className="profile-stat">
                  <span className="profile-stat-value">{orders.length}</span>
                  <span className="profile-stat-label">Commandes</span>
                </div>
                <div className="profile-stat">
                  <span className="profile-stat-value">
                    {fmt(orders.reduce((s, o) => s + (o.total || 0), 0))}
                  </span>
                  <span className="profile-stat-label">Total dépensé</span>
                </div>
              </div>
            </div>
          )}

          {/* ── Orders tab ── */}
          {activeTab === 'orders' && (
            <div className="profile-section">
              <h2>Mes commandes</h2>
              {ordersLoading ? (
                <div className="profile-loading">Chargement...</div>
              ) : orders.length === 0 ? (
                <div className="profile-empty">
                  <p>📦</p>
                  <p>Vous n'avez pas encore de commandes.</p>
                  <Link to="/" className="profile-shop-btn">Commencer les achats</Link>
                </div>
              ) : (
                <div className="orders-list">
                  {orders.map((order) => {
                    const status = STATUS_LABELS[order.status] || STATUS_LABELS.pending;
                    return (
                      <div className="order-card" key={order._id}>
                        <div className="order-card-header">
                          <div>
                            <p className="order-id">Commande #{order._id.slice(-8).toUpperCase()}</p>
                            <p className="order-date">
                              {new Date(order.createdAt).toLocaleDateString('fr-TN', {
                                day: '2-digit', month: 'long', year: 'numeric'
                              })}
                            </p>
                          </div>
                          <span className="order-status" style={{ background: status.color + '22', color: status.color }}>
                            {status.label}
                          </span>
                        </div>

                        <div className="order-items-preview">
                          {order.items?.slice(0, 3).map((item, i) => (
                            <img key={i} src={item.image} alt={item.name} title={item.name} />
                          ))}
                          {order.items?.length > 3 && (
                            <div className="order-items-more">+{order.items.length - 3}</div>
                          )}
                        </div>

                        <div className="order-card-footer">
                          <span>{order.items?.length} article{order.items?.length > 1 ? 's' : ''}</span>
                          <span className="order-total">{fmt(order.total)}</span>
                        </div>

                        {order.shipping?.city && (
                          <p className="order-shipping">
                            📍 {order.shipping.address}, {order.shipping.city} — {order.shipping.governorate}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
