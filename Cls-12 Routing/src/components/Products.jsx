import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router';

const Products = () => {

  let Homenavigate = useNavigate()
  function HandleNavigate(){
    Homenavigate("/");
  }
  return (
    <div>
      Products
      <Outlet />
      <Link to="Details"> Product Details</Link>
      <button onClick={HandleNavigate}>Click to Home </button>
    </div>
  );
}

export default Products