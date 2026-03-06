import React, { useContext } from 'react'
import './CartItems.css'
import { useNavigate} from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext'
import remove_icon from '../Asset/cart_cross_icon.png'

const CartItems = () => {
    const {getTotalCartAmount,cartItems,removefromCart, changeQuantity} = useContext(ShopContext);
    const navigate = useNavigate();
    console.log(cartItems)

    const handleProceedToCheckout = () => {
        if(cartItems.length<=0){
            alert("Cart is empty,Add products first")
        }
        else{
            navigate('/checkout');

        }

    };
    
    if (!cartItems) {
        return <div>Loading cart items...</div>; // You can replace this with a loading indicator or message
    }

    return (
        <div className='cartitems'>
            <div className='cartitems-format-main'>
                <p>Products</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />
            {cartItems.map((e) => (
                <div key={e.productId.id}>
                    <div className="cartitems-format cartitems-format-main">
                        <img src={e.productId.image} alt="" className='carticon-product' />
                        <p>{e.productId.name}</p>
                        <p>{e.productId.new_price}</p>
                        <div className='cartitems-quantity-controls'>
                            <span className='cartitems-quantity'>{e.quantity}</span>
                            <button onClick={() => changeQuantity(e.productId._id,-1)} className='cartitems-quantity-control'>-</button>
                            <button onClick={() => changeQuantity(e.productId._id,+1)} className='cartitems-quantity-control'>+</button>
                        </div>
                        <p>{e.productId.new_price * e.quantity}</p>
                        <img className='cartitems-remove-icon' src={remove_icon} onClick={() => { removefromCart(e.productId._id) }} alt="" />
                    </div>
                    <hr />
                </div>
            ))}
            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h1>Cart Totals</h1>
                    <div>
                        <div className="cartitems-total-items">
                            <p>Subtotal</p>
                            <p>{getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-items">
                            <p>Shipping Fee</p>
                            <p>Free</p>
                        </div>
                        <div className="cartitems-total-itemss">
                            <h3>Total</h3>
                            <h3>{getTotalCartAmount()}</h3>
                        </div>
                    </div>
                    <button onClick={handleProceedToCheckout}>PROCEED TO CHECKOUT</button>
                </div>
            </div>
        </div>
    );
};

export default CartItems;