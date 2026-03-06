

import './Item.css'
import { Link } from 'react-router-dom'

const Item = (props) => {

  const handleImageClick = () => {
    window.scrollTo(0, 0);
  };
  
  return (
    <div className='item'>
        <Link to={`/product/${props.id}`}><img onClick={handleImageClick} src={props.image} alt="" /></Link>
        <p>{props.name}</p>


        <div className="item-price">
          <div className='item-price-new'>
            {props.new_price}
          </div>
          <div className="item-old-price">
            {props.old_price}
          </div>
        </div>
        
    </div>
  
  )
}

export default Item