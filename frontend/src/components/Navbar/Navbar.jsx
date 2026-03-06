import React,{useContext, useState, useEffect} from 'react';// Import useState from react
import { useNavigate } from "react-router-dom";
import './navbar.css'
import logo from '../Asset/Logo00.png'
import cart_icon from '../Asset/cart_icon.png'
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import Searchicon from '../Asset/search.png'


const Navbar = () => {
    
    const[menu,setMenu] = useState('shop');
    const {getTotalCartItems} = useContext(ShopContext);
    
    let navigate = useNavigate();
    // function navigateToSearch(){
    //     navigate("/search")
    // }
    function navigateToLogin() {
        navigate("/login");
      }
      function navigateToCart() {
        navigate("/Cart");
      }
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
    <div className='Navbar'>
                <Link to='' className='nav-logo' style={{ textDecoration:'none'}} >
                            
                <img src={logo} alt='' />
                <p>EcoWise</p>

                </Link>



            <ul className="nav-categories">
                <li className='dropdown-btn' onClick={() => toggleMenu("shop")}>
                {/* <Link to='' className='dropdown-btn' style={{ textDecoration:'none'}} >All Products</Link> */}
                    <span className="dropdown-btn-text">All Products</span>
                    {menu === "shop" && (
                        <ul className="dropdown">
                           
                            
                            <li><Link to='/Home and Kitchen'>Home and Kitchen</Link></li>
                            <li><Link to='/Personal Care'>Personal Care</Link></li>
                            <li><Link to='/Fashion and Accessories'>Fashion and Accessories</Link></li>
                            <li><Link to='/Recreation'>Recreation</Link></li>
                            <li><Link to='/Office and Stationery'>Office and Stationery</Link></li>
                            <li><Link to='/Cleaning and Laundry'>Cleaning and Laundry</Link></li>
                            <li><Link to='/Gardening and Outdoor'>Gardening and Outdoor</Link></li>
                        </ul>
                    )}
                
                </li>
            </ul>


        <Link className="searchIcon" to='/search'>

        <img src={Searchicon}  alt="" />
            <p>Search</p>
        </Link>

        <Link className='nav-orders' to='/orders'>
            <b>My Orders</b> 
         </Link>
    
        <div className='nav-btn-login'>
            <img src={cart_icon} onClick={navigateToCart} alt=''/>
            <div className='nav-cart-count' onClick={navigateToCart}>{getTotalCartItems()}</div>

            {localStorage.getItem('auth-token')
            ?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>
            :<button onClick={navigateToLogin}>Login</button>}
            
        </div>
       
    </div>
  );
}

export default Navbar;