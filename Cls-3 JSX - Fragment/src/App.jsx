import React from 'react'
import './App.css'
import {Fragment} from 'react'

function App() {

    let devName = "Rishi Aravintha S"
    let Logged = true;
  return (
    // <>
    // <h1 style={{backgroundColor:'white',color:'grey' }}>Welcome to JSX - Fragment Concept </h1>
    // {devName} <br />
    // <label htmlFor="Concept">Concept : </label>
    // <input type="text" name="Concept"style={{color:'white'}}/> <br />
    // {/* <button onClick={}></button> */}
    // <button> Fragment </button>
    // </>

    // Use fragment with import react 

    // <React.Fragment>
    //   <h1 style={{backgroundColor:'white',color:'grey' }}>Welcome to JSX - Fragment Concept </h1>
    //  {devName} <br />
    //  <label htmlFor="Concept">Concept : </label>
    //  <input type="text" name="Concept"style={{color:'white'}}/> <br /> <br />
    //  {/* <button onClick={}></button> */}
    //  <button> Fragment </button>
    // </React.Fragment>

    <Fragment>
      <h1 style={{backgroundColor:'white',color:'grey' }}>Welcome to JSX - Fragment Concept </h1>
     <p>{devName}</p> <br />
     <label htmlFor="Concept">Concept : </label>
     <input type="text" name="Concept"style={{color:'white'}}/> <br /> <br />
     {/* <button onClick={}></button> */}
     <button> Fragment </button>

     {
      Logged && <p>Welcome to Our Website Thanks For Login </p> // Direct ah condition kuduthukalam 
     }

    </Fragment>,

  <>
    <h1>Thanks For Listening </h1>
  </>

  )
}

export default App
