import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const ByProduct = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { product } = state || {}; 
  const [quantity, setQuantity] = useState(1); 


  const increment = () => setQuantity(quantity + 1);

  const decrement = () => quantity > 1 && setQuantity(quantity - 1);

  const totalValue = (product.price * quantity).toFixed(2);


  const handleOrderNow = () => {
    console.log("Sending Product Data:", product); 
    navigate("/address", { state: { product } }); 
  };

  return (
    <div className="bycard_container">
      <div className="bycard_imgcolom">
        <img src={product.image} alt="Product" />
      </div>

      <div className="byproduct_alltextes">
        <h3>{product.title}</h3>
        <p className="instock_product">In Stock</p>
        <div className="byproduct-price_offer">
          <h6>-24%</h6>
          <h5>₹ {product.price}</h5>
        </div>
        <p className="offerprice">M.R.P : ₹17,000</p>

        <div className="counter_container">
          <p>Add Quantity:</p>
          <div className="byproduct_counter">
            <div onClick={decrement}><i className="fa-solid fa-minus"></i></div>
            <p>{quantity}</p>
            <div onClick={increment}><i className="fa-solid fa-plus"></i></div>
          </div>
        </div>


        <div className="total_value">
          <h6>Total Price:</h6>
          <h5>₹ {totalValue}</h5>
        </div>

        <div className="ordernow_button">
          <button onClick={handleOrderNow}>Order Now</button>
        </div>
      </div>
    </div>
  );
};

export default ByProduct;
