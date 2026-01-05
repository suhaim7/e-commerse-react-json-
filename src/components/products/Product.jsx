import React from 'react'
import './product.css'
const Product = ({img,title,desc,price}) => {
    
    
  return (
    <div className='cont'>

<div className='product-box'>
        <div className='product-img'>
            <img src={img} alt="" />
        </div>
        <div className='product-desc'> 
           <h1>{title}</h1>
           <div>
            <p>{desc}</p>
           </div>
           <div>
            <p>${price}</p>
           </div>
        </div>

    </div>
    </div>
    
  )
}

export default Product