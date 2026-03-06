import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OrdersList = () => {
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

            const response = await fetch('http://localhost:5000/orders/admin', {
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${authToken}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch orders');
            }

            const data = await response.json();
            setOrders(data || []); // Ensure orders is an array
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    const updateOrderStatus = async (orderId, status) => {
        try {
            const authToken = localStorage.getItem('auth-token');
            const response = await fetch(`http://localhost:5000/order/${orderId}`, {
                method: 'PUT',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${authToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status }),
            });

            if (!response.ok) {
                throw new Error('Failed to update order status');
            }

            const updatedOrder = await response.json();
            setOrders(orders.map(order => order._id === orderId ? updatedOrder : order));
        } catch (error) {
            console.error('Error updating order status:', error.message);
        }
    };

    const viewOrderDetails = (orderId) => {
        navigate(`/orders/${orderId}`);
    };

    const statuses = ['created', 'confirmed', 'packaged', 'shipped', 'out for delivery', 'delivered', 'canceled', 'returned'];

    return (
        <div>
            <h1>All Orders</h1>
            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Total Amount</th>
                        <th>Status</th>
                        <th>Action</th>
                        <th>Update Status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order._id}>
                            <td>{order._id}</td>
                            <td>{order.total}</td>
                            
                            <td>{order.status}</td>
                            <td>
                                <button onClick={() => viewOrderDetails(order._id)}>View Details</button>
                                {['pending', 'in_progress'].includes(order.status) && (
                                    // <button onClick={() => updateOrderStatus(order._id, 'canceled')}>Cancel Order</button>
                                    <button disabled>Cancel Order</button>

                                )}
                            </td>
                            <td>
                                {statuses.map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => updateOrderStatus(order._id, status)}
                                        disabled={order.status === status}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default OrdersList;
