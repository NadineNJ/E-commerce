import React from 'react';
import './Offers.css';
import exclusive_image from '../Assets/exclusive_image.png';
import { Link } from 'react-router-dom';

const Offers = () => {
  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Offres</h1>
        <h1>Exclusives Pour Vous</h1>
        <p>UNIQUEMENT SUR NOS MEILLEURES VENTES</p>
        <Link to="/womens">
          <button>Découvrir</button>
        </Link>
      </div>
      <div className="offers-right">
        <img src={exclusive_image} alt="exclusive offer" />
      </div>
    </div>
  );
};

export default Offers;
