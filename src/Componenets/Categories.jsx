// import React from "react";
// import "./Categories.css";
// import { useNavigate } from "react-router-dom";
// import electronicsImg from '../assets/electronics.jpg'
// import clothingImg from '../assets/clothing.jpg'
// import BeautyImg from '../assets/beauty.avif'
// import GroceryImg from '../assets/Grocery.jpg'

// function Categories() {




//   const categories = [
//     {
//       id: 1,
//       name: "Electronics",
//       image: electronicsImg,
//     },
//     {
//       id: 2,
//       name: "Clothing",
//       image: clothingImg,
//     },
//     {
//       id: 3,
//       name: "Beauty",
//       image: BeautyImg,
//     },
//     {
//       id: 4,
//       name: "Groceries",
//       image: GroceryImg,
//     }
//   ];
//   return (
//        <div>
//     <section className="categories-section">
//         <h2>Shop by Categories</h2>
//         <div className="categories-grid">
//           {categories.map((cat) => (
//             <div className="category-card" >
//               <img src={cat.image} alt={cat.name} />
//               <h3>{cat.name}</h3>
//             </div>
//           ))}
//         </div>
//     </section>
//     </div>
//   )
 
// }

// export default Categories;


import React from "react";
import "./Categories.css";
import { useNavigate } from "react-router-dom";
import electronicsImg from '../assets/electronics.jpg';
import clothingImg from '../assets/clothing.jpg';
import BeautyImg from '../assets/beauty.avif';
import GroceryImg from '../assets/Grocery.jpg';

function Categories() {
  const navigate = useNavigate(); // ✅ initialize navigate

  const categories = [
    {
      id: 1,
      name: "Electronics",
      image: electronicsImg,
    },
    {
      id: 2,
      name: "Clothing",
      image: clothingImg,
    },
    {
      id: 3,
      name: "Beauty",
      image: BeautyImg,
    },
    {
      id: 4,
      name: "Groceries",
      image: GroceryImg,
    }
  ];

  return (
    <div>
      <section className="categories-section">
        <h2>Shop by Categories</h2>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => navigate("/products", { state: { category: cat.name.toLowerCase() } })}
              style={{ cursor: 'pointer' }}
            >
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Categories;

