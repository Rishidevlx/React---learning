import React from 'react'
import ProductDetails from './ProductDetails';

// const ProductItem = (pros) => { 
// const ProductItem = (pros) => { // Normal method
    const ProductItem = ({prozproduct}) => {  // destrcture in parameter  // idhu dhan best practice  // same name dhan varanum 
//   let { prozproduct } = pros // destructure
//   console.log(prozproduct);
        console.log(prozproduct)
  return (
    <div>
      <h2>Below are the shop products 👇 </h2>
      {/* <section>
        <h3>product : {prozproduct.name}</h3>
        <h3>Original price : {prozproduct.price}</h3>
        <h3>Discount Price : {prozproduct.discount}</h3>
      </section> */}
      <ProductDetails 
      deepname = {prozproduct.name} // variable la object oda value ah store pani send pandrom 
      deepprice = {prozproduct.price}
      deepdis = {prozproduct.discount}
      />
    </div>
  );
};

export default ProductItem