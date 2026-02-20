import React from "react";
import PropTypes from "prop-types";

const ProductDetails = ({ deepname, deepprice, deepdis }) => { // destructure 
  return (
    <section>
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
