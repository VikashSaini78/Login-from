import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

function Quarydata() {
  const location = useLocation();
  const initialProduct = location.state?.product || null; 
  const [product, setProduct] = useState(initialProduct); 

  const handleClose = () => {
    setProduct(null); 
  };

  return (
    <>
      <div className="yourorder_container">
        <p>Your Order</p>
        <hr />
        {product ? (
          <div className="quarydata_imgcolom">
            <img
              src={product.image }
              alt= "error"
            />
            <p>{product.title}</p>
            <button
              className="btn-close"
              aria-label="Close"
              onClick={handleClose} 
            >
            
            </button>
          </div>
        ) : (
          <p>No items in your order.</p> 
        )}
        {product && (
          <div className="Submit_enquiry-button">
            <button>Submit Enquiry</button>
          </div>
        )}
      </div>
    </>
  );
}

export default Quarydata;
