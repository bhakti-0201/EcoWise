import React, { useContext, useState, useEffect } from 'react';// Import useState from react

import "./Navbar.css"
import navlogo from '../../assets/nav-logo.png'
import navProfile from '../../assets/nav-profile.png'
import dropIcon from '../../assets/dropdown_icon.png'
import { Link } from 'react-router-dom';
import { AdminContext } from '../../Context/AdminContext'



const Navbar = () => {

  const [menu, setMenu] = useState('shop');
  const {user} = useContext(AdminContext);

  const toggleMenu = (category) => {
    if (menu === category) {
      setMenu(null);
    } else {
      setMenu(category); // Open the dropdown for the selected category
    }
  };
  useEffect(() => {
    // Close the dropdown menu when the component mounts
    setMenu(null);


    //close when users clicks somewhere else
    const closeMenu = (event) => {
      if (!event.target.closest('.dropdown-btn')) {
        setMenu(null);
      }
    };

    document.body.addEventListener('click', closeMenu);

    return () => {
      document.body.removeEventListener('click', closeMenu);
    };
  }, []);

  return (
    <div className='navbar'>


      <Link to='' className='logo' style={{ textDecoration: 'none' }} >

        <img src={navlogo} alt='' className='nav-logo' />
        <p className='logo-name'>Ecowise</p>

      </Link>

            {localStorage.getItem('auth-token')
            ?      <li className='dropdown-btn' onClick={() => toggleMenu("shop")}>
            <div className="nav-profile">
              {/* <img src={navProfile} className ='nav-profile1' alt=""/> */}
              {/* <img src={dropIcon} className='drop-icon' alt='' /> */}
              <p className='drop-icon'>Profile</p>
    
            </div>
            {menu === "shop" && (
              <ul className="dropdown">
    
                <img src={navProfile} className='nav-profile1' alt="" />
    
                <p><b>Name: </b>{user.name}</p>
                <p><b>Email: </b>{user.email}</p>
                <p className='logOutBtn' onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</p>

    
              </ul>
            )}
    
          </li>
    
            
            :<></>}




    </div>
  )
}

export default Navbar