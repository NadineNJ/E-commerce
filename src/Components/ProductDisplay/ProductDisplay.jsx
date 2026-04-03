import React, { useContext, useState } from 'react';
import './ProductDisplay.css';
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import { ShopContext } from '../../Context/ShopContext';
import { useNavigate } from 'react-router-dom';

const ProductDisplay = ({ product }) => {
  const { addToCart, user } = useContext(ShopContext);
  const [selectedSize, setSelectedSize] = useState('');
  const navigate = useNavigate();
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    addToCart(product.id);
  };

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          {[product.image, product.image, product.image, product.image].map((img, i) => (
            <img key={i} src={img} alt={`view ${i + 1}`} />
          ))}
        </div>
        <div className="productdisplay-img">
          <img src={product.image} alt={product.name} />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-stars">
          {[...Array(4)].map((_, i) => <img key={i} src={star_icon} alt="star" />)}
          <img src={star_dull_icon} alt="star" />
          <p>(122)</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">{product.old_price.toFixed(3)} DT</div>
          <div className="productdisplay-right-price-new">{product.new_price.toFixed(3)} DT</div>
        </div>
        <div className="productdisplay-right-description">
          Un vêtement léger et confortable, idéal pour toutes les occasions. Fabriqué avec des matières de qualité, il allie style moderne et confort au quotidien.
        </div>
        <div className="productdisplay-right-size">
          <h1>Choisir la taille</h1>
          <div className="productdisplay-right-sizes">
            {sizes.map((size) => (
              <div
                key={size}
                className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </div>
            ))}
          </div>
        </div>
        <button onClick={handleAddToCart}>
          {user ? 'AJOUTER AU PANIER' : '🔒 Connectez-vous pour acheter'}
        </button>
        <p className="productdisplay-right-category"><span>Catégorie : </span>{product.category}</p>
        <p className="productdisplay-right-category"><span>Tags : </span>Tendance, Nouvelle Collection</p>
      </div>
    </div>
  );
};

export default ProductDisplay;
