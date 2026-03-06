import React, {createContext, useEffect, useState} from "react";


export const AdminContext = createContext(null);



const AdminContextProvider =(props) => {

    const [all_product,setAll_Product]=useState([]);
    const [user,setuser]=useState({});


    const [cartItems,setCartItems] = useState([

      ]);

    useEffect(()=>{
        fetch('http://localhost:5000/allproducts')
        .then((response)=>response.json())
        .then((data)=>setAll_Product(data))

        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:5000/User',{
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('auth-token')}`,
                    'Content-Type': 'application/json',
                },
            }).then((response)=>response.json())
            .then((data)=>setuser(data));
        }
                
   
    },[])
   

    const getCart=()=>{
        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:5000/cart',{
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('auth-token')}`,
                    'Content-Type': 'application/json',
                },
            }).then((response)=>response.json())
            .then((data)=>setCartItems(data));
        }
    }

    const addToCart = (itemId, quantity = 1) => {
        if (localStorage.getItem('auth-token')) {

    
            fetch('http://localhost:5000/cart', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('auth-token')}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ productId: itemId, quantity: quantity }),
            })
            .then((response) => response.json())
            .then((data) => {
                console.log(data)
                setCartItems(data)
            })
            .catch((error) => console.error('Error:', error));
        }
    };
    




    const removefromCart = (itemId)=>{
        
        if(localStorage.getItem('auth-token')){
            fetch(`http://localhost:5000/cart/${itemId}`,{
                method:'DELETE',
                headers:{
                    Accept:'application/form-data',
                    'Authorization': `Bearer ${localStorage.getItem('auth-token')}`,
                    'content-Type':'application/json',
                },
                body:JSON.stringify({"itemId":itemId}),
            })
            .then((response)=>response.json())
            .then((data)=>
                {
                    setCartItems(data)
                    console.log(data)
                }
                );
        }
        }

        const changeQuantity = (itemId, quantity) => {
            if (localStorage.getItem('auth-token')) {
    
        
                fetch('http://localhost:5000/cart', {
                    method: 'PUT',
                    headers: {
                        Accept: 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('auth-token')}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ productId: itemId, quantity: quantity }),
                })
                .then((response) => response.json())
                .then((data) => {
                    console.log(data)
                    setCartItems(data)
                })
                .catch((error) => console.error('Error:', error));
            }
        };


    

    const getTotalCartAmount = () => {
        try{
            let totalAmount = 0;
            cartItems.forEach((item) => {
                console.log(item)
                totalAmount += item.productId.new_price * item.quantity;
            });
            return totalAmount;
        }
        catch(e){
            return 0
        }

    }
    


    const getTotalCartItems = () =>{
        return cartItems.length
    };
    
   const contextValue = {
        getTotalCartItems,
        getTotalCartAmount,
        all_product,
        cartItems,
        addToCart,
        removefromCart,
        changeQuantity,

        user
    
    };

   return(
        <AdminContext.Provider value={contextValue}>
            {props.children}
        </AdminContext.Provider>
    );

}    


export default AdminContextProvider