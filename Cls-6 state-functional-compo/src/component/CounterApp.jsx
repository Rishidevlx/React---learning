import React, { useState } from "react";

const CounterApp = () => {
  // let arr1 = [1,2];
  // let [a,b] = arr1;
  // console.log(a);     // Destructure
  // console.log(b);

  // let count = 0;

  let [count, setCount] = useState(0); // syntax of destruture 

  function samplenum(){
    console.log(100);
    return 100;
  }

//   function samplenum2(){
//     console.log(100);
//     return 100;
//   }
  
  let [sample, setSample] = useState(samplenum);
//   let [sample, setSample] = useState(()=> samplenum2()); // arrow func vum use panikalam 


  function increaseValue() {
    // count += 1;
    // setCount(count+=1);
    // console.log(count);

    setCount((precount) => (precount += 1));
    setCount((precount) => (precount += 1));
    setCount((precount) => (precount += 1));

  }
  function decreaseValue() {
    //   count -= 1;
    // setCount(count-=1);
    // console.log(count);

    setCount((deccount) => (deccount -= 1)); // idhukum namma precount use panalam , en ah idhu func kula create agum  so local variable 
    setCount((deccount) => (deccount -= 1));
    setCount((deccount) => (deccount -= 1));


  }

  return (
    <div>
      <h1>Counter Application : {count} to {sample} </h1>
      <button onClick={increaseValue}>Increase</button>{" "}
      <button onClick={decreaseValue}>Decrease</button>
    </div>
  );
};

export default CounterApp;
