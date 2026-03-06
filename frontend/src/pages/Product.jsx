import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext.jsx';
import { useParams } from 'react-router-dom';
import Breadcrum from '../components/Breadcrums/Breadcrum.jsx';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay.jsx';
import DescriptionBox from '../components/DescriptionBox/DescriptionBox.jsx';

const Product = () => {
  const { all_product } = useContext(ShopContext);
  const { productId } = useParams();
  const product = all_product.find((e) => e.id === Number(productId));

  // Check if product is not yet loaded
  if (!product) {
    return <div>Loading...</div>; // You can replace this with a loading indicator or message
  }

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
      <DescriptionBox product={product} />
    </div>
  );
};

export default Product;
