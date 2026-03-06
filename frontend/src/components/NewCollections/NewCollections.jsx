import React, { useEffect, useState } from 'react'
import './NewCollections.css'
import Item from '../Item/Item.jsx'

const NewCollections = () => {

  const [new_collection,setNew_collection] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:5000/newcollection')
    .then((Response)=>Response.json())
    .then((data)=>setNew_collection(data));
  },[])

  return (
    <div className='new-collections'>
        <h1>New Collections</h1>
        <hr />
        <div className="collections">
            {new_collection.map((item,i)=>{
                return <Item key={i} id={item.id} name={item.name} image={item.image} price={item.price} />
            })}


        </div>
    </div>
  )
}

export default NewCollections