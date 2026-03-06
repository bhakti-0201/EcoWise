import React, { useContext } from 'react'
import './ProductDisplay.css'
import { useNavigate} from 'react-router-dom';
import star_icon from '../Asset/star_icon.png'
import star_dull_icon from '../Asset/star_dull_icon.png'
import { ShopContext } from '../../context/ShopContext'


const ProductDisplay = (props) => {
    
    const {product} = props;
    const {addToCart,cartItems} = useContext(ShopContext);
    const navigate = useNavigate();

    const navigateToCart = () => {
        navigate('/cart');

    };
    if (!cartItems) {
        return <div>Loading...</div>; // Or any other fallback UI
    }

    const isInCart = cartItems.some(item => item.productId._id === product._id);
    
  return (

    <div className='productdisplay'>
        <div className="productdisplay-left">
           
            <div className="product-display-img">
                <img className='productdisplay-main-img' src={product.image} alt="" />
            </div>
        </div>
        <div className="productdisplay-right">
            <h1>{product.name}</h1>
            <div className="producctdisplay-right-stars">
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_dull_icon} alt="" />
                <p>(122)</p>
            </div>
            <div className="productdisplay-prices">
                <div className="productdisplay-price-old">{product.old_price}</div>
                <div className="productdisplay-price-new">{product.new_price}</div>
            </div>
            <div className="productdisplay-description">
                {product.description}
            </div>
            {
        isInCart ? (
            <>
                        
          <p className='product-already-in-cart-text'>Product already in the cart</p>
          <button onClick={() => {navigateToCart()}}>Go to cart -{">"}</button>
            </>

        ) : (
          <button onClick={() => addToCart(product._id)}>ADD TO CART</button>
        )
      }
            <p className='productdisplay-catrgory'><span>Category :</span>{product.category}</p>
        </div>

    </div>
  )
}

export default ProductDisplay