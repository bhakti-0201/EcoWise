import { useContext, useState } from "react"
import { useNavigate } from 'react-router-dom';
import { ShopContext } from "../context/ShopContext"
import './CSS/Checkout.css'


const Checkout = () => {

    const navigate = useNavigate();
    const { getTotalCartAmount, cartItems, all_product } = useContext(ShopContext);
    const [customerInfo, setCustomerInfo] = useState({
        name: '',
        address: '',
    });



    const navigateToOrders = () => {
        navigate('/Orders');
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCustomerInfo({ ...customerInfo, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Order confirmed:', customerInfo);
        console.log('Cart Items:', cartItems);

        try {
            const authToken = localStorage.getItem('auth-token');
            if (!authToken) {
                throw new Error('Authentication token not found');
            }

            const response = await fetch('http://localhost:5000/order', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${authToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...customerInfo,
                    total: getTotalCartAmount(),

                })
            });

            if (!response.ok) {
                throw new Error('Failed to place order');
            }

            const data = await response.json();
            console.log('Order placed successfully:', data);
            // Redirect or show a success message here
            navigateToOrders(); // Redirect to orders page
        } catch (error) {
            console.error('Error placing order:', error.message);
            // Handle error, show error message, etc.
        }

    };

    return (
        <div className="checkout">
            <h1>Checkout</h1>
            <form onSubmit={handleSubmit}>
                <div className="checkout-field">
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={customerInfo.name}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className="checkout-field">
                    <label>Address:</label>
                    <input
                        type="text"
                        name="address"
                        value={customerInfo.address}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className="checkout-field">
                    <label>Payment Method:</label>
                    <div>
                        <input
                            type="radio"
                            id="RazorPay"
                            name="paymentMethod"
                            value="Razor Pay"
                            checked={customerInfo.paymentMethod === 'RazorPay'}
                            onChange={handleInputChange}
                        />
                        <label htmlFor="RazorPay">Razor Pay Payment Gateway</label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            id="PayOnDelivery"
                            name="paymentMethod"
                            value="PayOnDelivery"
                            checked={customerInfo.paymentMethod === 'PayOnDelivery'}
                            onChange={handleInputChange}
                        />
                        <label htmlFor="PayOnDelivery">Pay on delivery</label>
                    </div>
                </div>

                <button type="submit">Confirm Order</button>
            </form>
        </div>
    );
};

export default Checkout;
