import React, { useContext, useState } from 'react';
import './ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
import Item from '../Components/Item/Item';
import dropdown_icon from '../Components/Assets/dropdown_icon.png';
import banner_women from '../Components/Assets/banner_women.png';
import banner_mens from '../Components/Assets/banner_mens.png';
import banner_kids from '../Components/Assets/banner_kids.png';
import Footer from '../Components/Footer/Footer';

const banners = { women: banner_women, men: banner_mens, kid: banner_kids };

const categoryLabels = { women: 'Femmes', men: 'Hommes', kid: 'Enfants' };

const ShopCategory = ({ category }) => {
  const { all_product } = useContext(ShopContext);
  const [sortBy, setSortBy] = useState('default');

  let filtered = all_product.filter((p) => p.category === category);

  if (sortBy === 'low') filtered = [...filtered].sort((a, b) => a.new_price - b.new_price);
  else if (sortBy === 'high') filtered = [...filtered].sort((a, b) => b.new_price - a.new_price);

  return (
    <div>
      <img className="shopcategory-banner" src={banners[category]} alt={category} />
      <div className="shopcategory-indexSort">
        <p>
          <span>{filtered.length} produits</span> dans {categoryLabels[category]}
        </p>
        <div className="shopcategory-sort">
          Trier par
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Par défaut</option>
            <option value="low">Prix croissant</option>
            <option value="high">Prix décroissant</option>
          </select>
          <img src={dropdown_icon} alt="trier" />
        </div>
      </div>
      <div className="shopcategory-products">
        {filtered.map((item) => (
          <Item key={item.id} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default ShopCategory;
