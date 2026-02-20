import React from "react";
import { useContext } from "react";
import { UserContext } from "../App";

const Header = () => {

  let {user : {Uname}} = useContext(UserContext);


  return (
    <header>
      <h1>Heading Content</h1>
      <h3 style={{backgroundColor:"black", color:"white", borderRadius:'50%',textAlign:"center",padding: '5px'}}>{Uname.slice(0,1)}</h3>
    </header>
  );
};

export default Header;
