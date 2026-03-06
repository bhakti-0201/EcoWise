import React from 'react'
import './Admin.css'
import Sidebar from '../../Components/Sidebar/Sidebar'
import { Routes,Route } from 'react-router-dom'
import AddProduct from '../../Components/Add Product/AddProduct'
import ListProduct from '../../Components/ListProduct/ListProduct'
import LoginSignup from '../LoginSignUp'
import AdminDash from '../AdminDash/AdminDash'
import DashHome from '../../Components/DashHome/DashHome'
import Orders from '../../Components/Orders/Orders'
import OrderDetails from '../../Components/OrderDeatails/OrderDetails'



const Admin = () => {
  return (
    <div className='admin'>
        <Routes>
          

          <Route path="/" element={<LoginSignup/>}/>
          <Route path="/adminDash" element={<AdminDash/>}>
            <Route path='addproduct' element ={<AddProduct/>}/>
            <Route path='listproduct' element ={<ListProduct/>}/>
            <Route path='' element ={<DashHome/>}/>
            <Route path='orders' element={<Orders/>}/>
            <Route path='orders/:orderId' element={<OrderDetails/>}/>
          </Route>

        </Routes>
    </div>
  )
}

export default Admin