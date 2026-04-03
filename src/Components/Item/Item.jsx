import React from 'react';
import { Link } from 'react-router-dom';
import './Item.css';

const Item = ({ id, name, image, new_price, old_price }) => {
  return (
    <div className="item">
      <Link to={`/product/${id}`} onClick={() => window.scrollTo(0, 0)}>
        <div className="item-img-wrap">
          <img src={image} alt={name} />
          <div className="item-overlay" />
        </div>
      </Link>
      <div className="item-info">
        <p className="item-name">{name}</p>
        <div className="item-prices">
          <span className="item-price-new">{new_price.toFixed(3)} DT</span>
          <span className="item-price-old">{old_price.toFixed(3)} DT</span>
        </div>
      </div>
    </div>
  );
};

export default Item;
