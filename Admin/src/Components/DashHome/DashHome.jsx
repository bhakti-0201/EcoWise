import React from 'react'
import "./DashHome.css"
import navlogo from '../../assets/nav-logo.png'

export default function DashHome() {
  return (
    <div>
        <div className="logoContainer">
            <img src={navlogo} alt="" className='logoDash' />
            <h1>
                Ecowise | <i>Admin</i>
            </h1>
            <p>Access Administrative tools for the ecowise ecommerce through the side pannel</p>

        </div>  
    </div>
  )
}
