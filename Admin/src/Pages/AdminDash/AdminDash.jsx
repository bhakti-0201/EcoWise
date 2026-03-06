import React from 'react'
import './AdminDash.css'
import Sidebar from '../../Components/Sidebar/Sidebar'
import { Routes,Route,Outlet } from 'react-router-dom'





const AdminDash = () => {
  return (
    <div className='admin'>
        <Sidebar/>
        <Outlet />


    </div>
  )
}

export default AdminDash