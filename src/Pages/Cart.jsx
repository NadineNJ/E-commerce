import React, { useContext, useState } from 'react';
import './Cart.css';
import { ShopContext } from '../Context/ShopContext';
import cart_cross_icon from '../Components/Assets/cart_cross_icon.png';
import Footer from '../Components/Footer/Footer';
import api from '../api/api';
import { Link } from 'react-router-dom';

const fmt = (n) => n.toFixed(3) + ' DT';

const Cart = () => {
  const { all_product, cartItems, removeFromCart, addToCart, getTotalCartAmount, user, setCartItems } = useContext(ShopContext);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [step, setStep] = useState('cart');
  const [payMethod, setPayMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  const [shipping, setShipping] = useState({ name:'', address:'', city:'', postalCode:'', governorate:'' });

  const cartProducts = all_product.filter((p) => cartItems[p.id] > 0);
  const subtotal = getTotalCartAmount();
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const handlePromo = () => {
    if (promoCode.trim().toLowerCase() === 'promo10') setPromoApplied(true);
  };

  const removeAll = (product) => {
    for (let i = 0; i < cartItems[product.id]; i++) removeFromCart(product.id);
  };

  const handlePlaceOrder = async () => {
    setOrderLoading(true);
    const items = cartProducts.map(p => ({
      productId: p.id, name: p.name, image: p.image,
      price: p.new_price, quantity: cartItems[p.id],
    }));
    if (user) {
      await api.placeOrder({ items, total, shipping, paymentMethod: payMethod }).catch(() => {});
    }
    // clear local cart
    const empty = {};
    all_product.forEach(p => { empty[p.id] = 0; });
    setCartItems(empty);
    setOrderLoading(false);
    setOrderPlaced(true);
  };

  // ── Auth guard ──
  if (!user) {
    return (
      <div>
        <div className="cart-login-wall">
          <div className="cart-login-icon">🔒</div>
          <h2>Connexion requise</h2>
          <p>Vous devez être connecté pour accéder à votre panier et passer une commande.</p>
          <Link to="/login" className="btn-checkout" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Se connecter
          </Link>
          <p className="cart-login-sub">
            Pas encore de compte ? <Link to="/login">Créer un compte</Link>
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  if (orderPlaced) {    return (
      <div>
        <div className="order-success">
          <div className="order-success-icon">✅</div>
          <h2>Commande confirmée !</h2>
          <p>Merci pour votre achat. Vous recevrez une confirmation par e-mail.</p>
          <a href="/" className="btn-checkout" style={{ textDecoration:'none', display:'inline-block', marginTop:'16px' }}>
            Continuer les achats
          </a>
        </div>
        <Footer />
      </div>
    );
  }

  if (step === 'checkout') {
    return (
      <div>
        <div className="checkout-page">
          <div className="checkout-left">
            <h2 className="checkout-title">Finaliser la commande</h2>

            <div className="checkout-section">
              <h3>Informations de livraison</h3>
              <div className="checkout-grid">
                <input type="text" placeholder="Prénom" value={shipping.name} onChange={e => setShipping({...shipping, name: e.target.value})} className="full" />
                <input type="text" placeholder="Adresse" value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})} className="full" />
                <input type="text" placeholder="Ville" value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})} />
                <input type="text" placeholder="Code postal" value={shipping.postalCode} onChange={e => setShipping({...shipping, postalCode: e.target.value})} />
                <select className="full" value={shipping.governorate} onChange={e => setShipping({...shipping, governorate: e.target.value})}>
                  <option value="">Gouvernorat</option>
                  {["Tunis","Ariana","Ben Arous","Manouba","Nabeul","Zaghouan","Bizerte","Béja","Jendouba","Kef","Siliana","Sousse","Monastir","Mahdia","Sfax","Kairouan","Kasserine","Sidi Bouzid","Gabès","Médenine","Tataouine","Gafsa","Tozeur","Kébili"].map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="checkout-section">
              <h3>Mode de paiement</h3>
              <div className="pay-methods">
                {[
                  { id: 'card',    label: '💳 Carte bancaire (CIB / VISA)' },
                  { id: 'cash',    label: '💵 Paiement à la livraison' },
                  { id: 'virement',label: '🏦 Virement bancaire' },
                ].map((m) => (
                  <div
                    key={m.id}
                    className={`pay-method ${payMethod === m.id ? 'active' : ''}`}
                    onClick={() => setPayMethod(m.id)}
                  >
                    <span className="pay-radio" />
                    {m.label}
                  </div>
                ))}
              </div>

              {payMethod === 'card' && (
                <div className="checkout-grid" style={{ marginTop: '16px' }}>
                  <input type="text" placeholder="Nom sur la carte" className="full" />
                  <input type="text" placeholder="Numéro de carte" className="full" maxLength={19} />
                  <input type="text" placeholder="MM / AA" />
                  <input type="text" placeholder="CVV" maxLength={4} />
                </div>
              )}
              {payMethod === 'cash' && (
                <p className="pay-info">Vous payez en espèces à la réception de votre commande. Disponible partout en Tunisie.</p>
              )}
              {payMethod === 'virement' && (
                <p className="pay-info">Les coordonnées bancaires vous seront envoyées par e-mail après confirmation de la commande.</p>
              )}
            </div>

            <div className="checkout-actions">
              <button className="btn-back" onClick={() => setStep('cart')}>← Retour au panier</button>
              <button className="btn-pay" onClick={handlePlaceOrder} disabled={orderLoading}>
                {orderLoading ? 'Traitement...' : `Confirmer la commande — ${fmt(total)}`}
              </button>
            </div>
          </div>

          <div className="checkout-right">
            <h3>Récapitulatif</h3>
            <div className="summary-items">
              {cartProducts.map((p) => (
                <div className="summary-item" key={p.id}>
                  <img src={p.image} alt={p.name} />
                  <div className="summary-item-info">
                    <p>{p.name}</p>
                    <span>Qté : {cartItems[p.id]}</span>
                  </div>
                  <b>{fmt(p.new_price * cartItems[p.id])}</b>
                </div>
              ))}
            </div>
            <hr />
            <div className="summary-row"><span>Sous-total</span><span>{fmt(subtotal)}</span></div>
            {promoApplied && <div className="summary-row discount"><span>Remise (10%)</span><span>-{fmt(discount)}</span></div>}
            <div className="summary-row"><span>Livraison</span><span>Gratuite</span></div>
            <hr />
            <div className="summary-row total"><b>Total</b><b>{fmt(total)}</b></div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <div className="cart-page">
        <h2 className="cart-page-title">
          Mon Panier {cartProducts.length > 0 && <span>({cartProducts.length} article{cartProducts.length > 1 ? 's' : ''})</span>}
        </h2>

        {cartProducts.length === 0 ? (
          <div className="cart-empty-state">
            <p>🛒</p>
            <h3>Votre panier est vide</h3>
            <p>Ajoutez des articles pour commencer.</p>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-panel">
              <div className="cart-header-row">
                <span>Produit</span>
                <span>Prix</span>
                <span>Qté</span>
                <span>Total</span>
                <span></span>
              </div>
              {cartProducts.map((product) => (
                <div className="cart-row" key={product.id}>
                  <div className="cart-product-info">
                    <img src={product.image} alt={product.name} />
                    <p>{product.name}</p>
                  </div>
                  <span className="cart-cell">{fmt(product.new_price)}</span>
                  <div className="cart-qty-ctrl">
                    <button onClick={() => removeFromCart(product.id)}>−</button>
                    <span>{cartItems[product.id]}</span>
                    <button onClick={() => addToCart(product.id)}>+</button>
                  </div>
                  <span className="cart-cell cart-line-total">{fmt(product.new_price * cartItems[product.id])}</span>
                  <img src={cart_cross_icon} alt="supprimer" className="cart-remove-btn" onClick={() => removeAll(product)} />
                </div>
              ))}
            </div>

            <div className="cart-summary-panel">
              <h3>Récapitulatif</h3>
              <div className="summary-row"><span>Sous-total</span><span>{fmt(subtotal)}</span></div>
              {promoApplied && <div className="summary-row discount"><span>Remise (10%)</span><span>-{fmt(discount)}</span></div>}
              <div className="summary-row"><span>Livraison</span><span>Gratuite</span></div>
              <hr />
              <div className="summary-row total"><b>Total</b><b>{fmt(total)}</b></div>

              <div className="promo-box">
                <input
                  type="text"
                  placeholder='Code promo (ex: "PROMO10")'
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={promoApplied}
                />
                <button onClick={handlePromo} disabled={promoApplied}>
                  {promoApplied ? '✓' : 'Appliquer'}
                </button>
              </div>
              {promoApplied && <p className="promo-success">Code appliqué — 10% de remise !</p>}

              <button className="btn-checkout" onClick={() => setStep('checkout')}>
                Passer la commande →
              </button>            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
