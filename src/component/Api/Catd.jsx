import React from 'react';
import "./Card.css"

function Card({ items }) {  
  return (
    <>
      <div className='container_image'>
      {items.map((value) => (
        
        <div className="mt-4">
        <img src={value.profile_path} alt=''/>
          <div className="card p-3 shadow-sm">
            <h6>Name :-{value.name}</h6>
          </div>
        </div>
       
        
        
      ))}
    </div>

    </>
  );
}

export default Card;
