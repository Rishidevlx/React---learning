import React from "react";
import style, { styled } from "styled-components";

let Register = styled.button`
  background-color: transparent;
  color: Red;
  width: 100px;
  height: 40px;
`;
let Newregister = styled(Register)`
  background-color: blue;
  color: white;
`;
let bgStyles = {
  backgroundColor: "red",
  color: "white",
  padding: "5px",
  boxShadow: "10px 5px 15px black",
};
const Content = () => {
    let User = "User Name "
    function userName(User) {
     User="Rishi"
    console.log(" Register Name is ", User)
  }
  function UserNametwo(){
    User = "Aravind";
    console.log("Registered User name is ", User)
  }
};

export default Content;
