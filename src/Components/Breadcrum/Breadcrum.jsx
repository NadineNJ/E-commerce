import React from 'react';
import './Breadcrum.css';
import arrow_icon from '../Assets/breadcrum_arrow.png';

const Breadcrum = ({ product }) => {
  return (
    <div className="breadcrum">
      ACCUEIL <img src={arrow_icon} alt=">" />
      BOUTIQUE <img src={arrow_icon} alt=">" />
      {product.category.toUpperCase()} <img src={arrow_icon} alt=">" />
      {product.name}
    </div>
  );
};

export default Breadcrum;
