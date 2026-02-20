import React, { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router';
import Button from "react-bootstrap/Button";

const Products = () => {

  let [count,setCount] = useState(0);
  let [count1, setCount1] = useState(1);


  // useEffect(()=>{
  //   console.log("UseEffect Execute every render !")
  // })

  useEffect(()=>{
    console.log("It only execute in state 1 ")
  },[count])

  useEffect(()=>{
    console.log("Itt execute only in state 2")
  },[count1])
  
  return (
    <div>
      Products
      <h1>State : {count}</h1>
      <h2>State 2 : {count1}</h2>
      <Outlet />
      <Link to="Details"> Product Details</Link>
     <Button variant='primary' onClick={()=>{setCount(count+=1)}}>Increase</Button>
     <Button variant='primary' onClick={()=>{setCount1(count1+=1)}}>increase 2nd btn</Button>
    </div>
  );
}

export default Products