import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';
import Breadcrum from '../Components/Breadcrum/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';
import Footer from '../Components/Footer/Footer';

const Product = () => {
  const { productID } = useParams();
  const { all_product } = useContext(ShopContext);
  const product = all_product.find((p) => p.id === Number(productID));

  if (!product) return <div style={{ padding: '80px', textAlign: 'center' }}>Product not found.</div>;

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
      <RelatedProducts category={product.category} />
      <Footer />
    </div>
  );
};

export default Product;
