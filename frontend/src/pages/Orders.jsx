import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const authToken = localStorage.getItem('auth-token');
            if (!authToken) {
                throw new Error('Authentication token not found');
            }

            const response = await fetch('http://localhost:5000/orders', {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${authToken}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch orders');
            }

            const data = await response.json();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error.message);
        }
    };

    const viewOrderDetails = (orderId) => {
        navigate(`/orders/${orderId}`);
    };

    const cancelOrder = async (orderId) => {
        
        try {
            const authToken = localStorage.getItem('auth-token');
            if (!authToken) {
                throw new Error('Authentication token not found');
            }

            const response = await fetch(`http://localhost:5000/order/${orderId}/cancel`, {
                method: 'PUT',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${authToken}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch orders');
            }

            const data = await response.json();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error.message);
        }
    };

    

    return (
        <div>
            <h1>Your Orders</h1>
            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Order Title</th>

                        <th>Total Amount</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order._id}>
                            <td>{order._id}</td>
                            <td>{order.items[0].productId.name}+{order.items.length}</td>
                            <td>{order.total}</td>
                            <td>{order.status}</td>
                            <td>
                                <button onClick={() => viewOrderDetails(order._id)}>View Details</button>
                                
                                {['created','confirmed', 'packaged'].includes(order.status) && (
                                    <button onClick={() => cancelOrder(order._id)}>Cancel Order</button>
                                )}
                                

                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Orders;
