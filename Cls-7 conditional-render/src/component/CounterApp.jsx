import React, { useState } from "react";
import styled from "styled-components";

const CounterApp = () => {
  let [count, setCount] = useState(0);
  let [data, setData] = useState("Loading");

  function increaseValue() {
    setCount((precount) => (precount += 1)); // arrow func use pana (argument)=>{ return } - return ah remove panum bothu () add agum 
    console.log(count);
  }

  let message;
  let remainingcount = 10 - count;

  if (count < 10) {
    message = (
      <div>
        <h3>You clicked {count} times</h3>
        <p>Still {remainingcount} more to reach a 10% Reward</p>
      </div>
    );
  } else if (count === 10) {
    message = (
      <div>
        <h3>You clicked {count} times ! </h3>
        <p>You Unlocked a 10 % Discount </p>
      </div>
    );
  } else if (count < 20) {
    message = (
      <div>
        <h3>You clicked {count} times ! </h3>
        <p>you're on the way to get more Rewards </p>
      </div>
    );
  } else if (count === 20) {
    message = (
      <div>
        <h3>You clicked {count} times ! </h3>
        <p>you reached 20 % reward </p>
      </div>
    );
  } else if (count === 25) {
    message = (
      <div>
        <h3>You clicked {count} times ! </h3>
        <p>you are a master clicker </p>
      </div>
    );
  }

  let switchCond = () => {
    switch (data) {
      case "Loading":
        return <Loadcompo />; // return la functions ah call pana koodathu component ah call pananum 
        break;
      case "Success":
        return <Successcompo />;
        break;
      case "Error":
        return <Errorcompo />;
        break;
      }
  };

  return (
    <div>
      <h1>Click to unlock the Reward 🥳🥂 : {count}</h1>
      <button onClick={increaseValue}>Click me ! </button>
      {message}
      {switchCond()}

      {/* {count >= 10 ? (
        <p>Unlock your 10% Discount </p>
      ) : (
        <p>Click 10 times to unlock Rewards</p>
      )}
    { count >= 20 && <p>You are a click master ! 🥳</p>} */}
    </div>
  );
};

export default CounterApp;

function Loadcompo() { // component epomae First letter capital ah dhan irukanum 
  return( // inga return pandrathu dhan component ah display agum 
    
    <h4>Loading...😒</h4> 
  )
}

function Successcompo() {
  return(
    
    <h4>Successfully Data Received 😍</h4>
  )
}

function Errorcompo() {
    return(
      
      <h4>Error Occured...😫</h4>
    )
}

// use State use panni... data nu oru variable ah switch case la vachu condition check pandrom....andha condition ku etha mathit component ah return pandrom 