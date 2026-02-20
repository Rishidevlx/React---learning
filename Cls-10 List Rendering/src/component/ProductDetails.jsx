import React from "react";
import PropTypes from "prop-types";
import { UserContext } from "../App";
import { useContext } from "react";

const ProductDetails = ({ deepname, deepprice, deepdis }) => { // destructure 

  // let userdetail = useContext(UserContext);

  let {user} = useContext(UserContext);
  console.log(user);


  return (
    <section>
      <article>
        {/* <h1>User name is : {userdetail.Uname}</h1> */}
        <h3>User name is : {user.Uname} </h3>
        <h3>User Age is : {user.Age}</h3>
        <h3>User Email id : {user.email}</h3>
      </article>
      <p>Pros Drilling </p>
      {/* variable ah call pandrom  */}
      <h1> name : {deepname}</h1>
      <h1>price : {deepprice}</h1>
      <h1>discount : {deepdis}</h1>
    </section>
  );
};

export default ProductDetails;

ProductDetails.propTypes = {
    deepname : PropTypes.number.isRequired, // check pandrom .... vandha props value crt ah nu also irukanu 
    deepprice : PropTypes.string.isRequired
}
