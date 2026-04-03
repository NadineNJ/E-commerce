import React, { useContext, useState, useRef, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import logoo from '../Assets/logoo.png';
import cart_icon from '../Assets/cart_icon.png';
import { ShopContext } from '../../Context/ShopContext';

export const Navbar = () => {
  const { getTotalCartItems, user, logout } = useContext(ShopContext);
  const navigate = useNavigate();
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  // close dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => { setDropOpen(false); logout(); navigate('/'); };

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo-container">
          <img src={logoo} alt="Shopper logo" />
          <span className="logo-text">Shopper</span>
        </Link>
      </div>

      <nav className="nav-center">
        <ul className="nav-links">
          {[
            { name: 'Accueil', path: '/' },
            { name: 'Hommes',  path: '/mens' },
            { name: 'Femmes',  path: '/womens' },
            { name: 'Enfants', path: '/kids' },
          ].map((item) => (
            <li key={item.name}>
              <NavLink to={item.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav-right">
        {user ? (
          <div className="nav-user-wrap" ref={dropRef}>
            <button className="login-btn user-btn" onClick={() => setDropOpen(!dropOpen)}>
              👤 {user.name.split(' ')[0]} <span className="nav-chevron">{dropOpen ? '▲' : '▼'}</span>
            </button>
            {dropOpen && (
              <div className="nav-dropdown">
                <div className="nav-dropdown-header">
                  <p className="nav-dropdown-name">{user.name}</p>
                  <p className="nav-dropdown-email">{user.email}</p>
                </div>
                <hr />
                <Link to="/profile" className="nav-dropdown-item" onClick={() => setDropOpen(false)}>
                  👤 Mon profil
                </Link>
                <Link to="/profile?tab=orders" className="nav-dropdown-item" onClick={() => setDropOpen(false)}>
                  📦 Mes commandes
                </Link>
                <Link to="/cart" className="nav-dropdown-item" onClick={() => setDropOpen(false)}>
                  🛒 Mon panier
                </Link>
                <hr />
                <button className="nav-dropdown-item logout" onClick={handleLogout}>
                  🚪 Se déconnecter
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">
            <button className="login-btn">Connexion</button>
          </Link>
        )}

        <Link to="/cart" className="cart">
          <img src={cart_icon} alt="Panier" />
          <span className="cart-count">{getTotalCartItems()}</span>
        </Link>
      </div>
    </header>
  );
};
