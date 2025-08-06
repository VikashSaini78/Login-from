import React, { useState } from "react";

const data = [
  {
    id: "1",
    name: "image",
    default: "./media/colom4.jpg",
    hover: "./media/inimage1.webp",
  },
  {
    id: "2",
    name: "image",
    default: "./media/colom5.jpg",
    hover: "./media/inimage2.webp",
  },
  {
    id: "3",
    name: "image",
    default: "./media/join.webp",
    hover: "./media/inimage5.webp",
  },
  {
    id: "4",
    name: "image",
    default: "./media/colom6.jpg",
    hover: "./media/inimage6.webp",
  },
  {
    id: "5",
    name: "image",
    default: "./media/colom7.jpg",
    hover: "./media/inimage7.webp",
  },
  {
    id: "6",
    name: "image",
    default: "./media/colom8.avif",
    hover: "./media/inimage8.webp",
  },
  {
    id: "7",
    name: "image",
    default: "./media/colom9.jpeg",
    hover: "./media/inimage9.webp",
  },
];

function Bagapi() {
  const [hoveredImage, setHoveredImage] = useState(null);

  return (
    <div className="container">
      <div className="image_apicolom flex flex-wrap gap-4 p-4">
        {data.map((value) => (
          <div
            key={value.id}
            className=""
            onMouseEnter={() => setHoveredImage(value.id)}
            onMouseLeave={() => setHoveredImage(null)}
          >
            <img
              src={hoveredImage === value.id ? value.hover : value.default}
              alt="Image error"
            />
            <h6 className="p-3">id: {value.id}</h6>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bagapi;
