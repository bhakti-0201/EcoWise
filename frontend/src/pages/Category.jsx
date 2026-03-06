import React, {useContext} from 'react'
import './CSS/Category.css'
import { ShopContext } from '../context/ShopContext'
import dropdown_icon from '../components/Asset/dropdown_icon.png'
import Item from '../components/Item/Item'


const Category = (props) => {
  const {all_product} = useContext(ShopContext);

  return (
    <div className='category-banner'>
      <img height="480px" width="1400px" src={props.banner} alt="" />
      <div className="category-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="category-sort">
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="category-products">
      {all_product.map((item,i)=>{
          if(props.category===item.category){
            return <Item key={i} id={item.id} name={item.name} image={item.image} old_price={item.old_price} new_price={item.new_price}/>
          }
          else{
            return null;
          }
        })}
      </div>
      <div className="category-loadmore">
        Explore More
      </div>
    </div>
  );
};

export default Category