import React from 'react'
import './Sidebar.css'
import {Link} from 'react-router-dom'
import add_product_icon from '../../assets/Product_Cart.png'
import list_product_icon from '../../assets/inventory.png'
import list_orders from '../../assets/order.png'

//import update_product_icon from '../../assets/updateProduct.png'
//import manage_user_icon from '../../assets/manageUsersCart.png'

const Sidebar = () => {
  return (
    <div className='sidebar'>
        <Link to={'addproduct'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={add_product_icon} alt='' />
                <p>Add Product</p>
            </div>
        </Link>
        <Link to={'listproduct'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={list_product_icon} alt='' />
                <p>List Product</p>
            </div>
        </Link>
        <Link to={'orders'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={list_orders} alt='' />
                <p>Manage Orders</p>
            </div>
        </Link>
        {/* <Link to={'/updateproduct'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={update_product_icon} alt='' />
                <p>Update Product</p>
            </div>
        </Link>
        <Link to={'/manageusers'} style={{textDecoration:"none"}}>
            <div className="sidebar-item">
                <img src={manage_user_icon} alt='' />
                <p>Manage Users</p>
            </div>
        </Link> */}
    </div>
  )
}

export default Sidebar