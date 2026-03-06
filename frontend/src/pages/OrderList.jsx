
import React from 'react';
import './CSS/OrderList.css';

const OrderList = ({ orders }) => {
  return (
    <div className="order-list">
      {orders.map(order => (
        <div key={order.id} className="order-item">
          <h3>Order ID: {order.id}</h3>
          <p>Items: {order.items}</p>
          <p>Status: {order.status}</p>
          <p>...</p> {/* Add more order details as needed */}
        </div>
      ))}
    </div>
  );
};

export default OrderList;
