import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function  Allproduct() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();

  // Fetch products from API
  useEffect(() => {
    fetch('https://fakestoreapi.com/products/')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setData(data);
        setFilteredData(data);
      });
  }, []);

  // Filter products by category
  const handleFilter = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredData(data);
    } else {
      const filtered = data.filter((item) => item.category === category);
      setFilteredData(filtered);
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
    navigate('/');
  };


  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

//   const data = [
//     {
//      id:"1",
//      name:"image",
//      image:"./media/colom14.png"
//   },
//   {
//     id:"1",
//     name:"image",
//     image:"./media/colom15.jpg"
//  },

//  {
//   id:"1",
//   name:"image",
//   image:"./media/colom16.avif"
// },

// {
//   id:"1",
//   name:"image",
//   image:"./media/colom17.avif"
// },

// {
//   id:"1",
//   name:"image",
//   image:"./media/colom18.avif"
// },

// {
//   id:"1",
//   name:"image",
//   image:"./media/colom19.png"
// },
// ];
  return (
    <>
      <div className="logout_button">
        <button onClick={handleLogout} className="logout_link">
          Log out
        </button>
      </div>

      <div className="buttons_container">
        {/* <button
          className={selectedCategory === 'bags' ? 'active' : ''}
          onClick={() => handleFilter('bags')}
        >
          Bags
        </button> */}
        <button
          className={selectedCategory === "men's clothing" ? 'active' : ''}
          onClick={() => handleFilter("men's clothing")}
        >
          Men's Clothing
        </button>
        <button
          className={selectedCategory === "women's clothing" ? 'active' : ''}
          onClick={() => handleFilter("women's clothing")}
        >
          Women's Clothing
        </button>
        <button
          className={selectedCategory === 'electronics' ? 'active' : ''}
          onClick={() => handleFilter('electronics')}
        >
          Electronics
        </button>
        <button
          className={selectedCategory === 'all' ? 'active' : ''}
          onClick={() => handleFilter('all')}
        >
          Show All
        </button>
      </div>

      <div className="container_images-colom">
        {filteredData.map((value) => (
          <div key={value.id} className="image_colom-div" onClick={() => handleProductClick(value.id)}>
            <img src={value.image} alt={value.category} />
            <h5>{value.category}</h5>
          </div>
        ))}
      </div>

    </>
  );
} 

export default Allproduct;




