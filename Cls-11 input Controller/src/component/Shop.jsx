import React, { useState } from 'react'
import ProductItem from './ProductItem';

const Shop = () => {

    let [product,setProduct] = useState({name:"Iphone 17", price:100000,discount:10000});
  return (
    <div>
        <h2>Welcome to our shop 💕</h2>
        <ProductItem  prozproduct = {product}/> 
        {/* state oda key = {value} */}
    </div>
  )
}

export default Shop