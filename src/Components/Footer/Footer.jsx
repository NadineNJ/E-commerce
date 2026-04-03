import React from 'react';
import './Footer.css';
import logoo from '../Assets/logoo.png';
import instagram_icon from '../Assets/instagram_icon.png';
import pintester_icon from '../Assets/pintester_icon.png';
import whatsapp_icon from '../Assets/whatsapp_icon.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <img src={logoo} alt="Shopper" />
        <p>Shopper</p>
      </div>
      <ul className="footer-links">
        <li>Société</li>
        <li>Produits</li>
        <li>Nos Boutiques</li>
        <li>À Propos</li>
        <li>Contact</li>
      </ul>
      <div className="footer-social">
        <div className="footer-icon"><img src={instagram_icon} alt="instagram" /></div>
        <div className="footer-icon"><img src={pintester_icon} alt="pinterest" /></div>
        <div className="footer-icon"><img src={whatsapp_icon} alt="whatsapp" /></div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright © 2025 Shopper Tunisie — Tous droits réservés</p>
      </div>
    </footer>
  );
};

export default Footer;
