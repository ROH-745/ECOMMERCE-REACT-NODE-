
// import React from "react";
// import "./Products.css";


// import { Link } from 'react-router-dom'

// function Products({ products }) {



//   return (
//     <div>
//       <div className="main">
//         <h1 className="h1">
          
//         </h1>
//         <div className="productt-grid">
//           {products.map((item) => (
//             <div key={item.id} className="productt-card">
//               <img src={item.image} alt={item.name} width="150" />
//               <h3>{item.name}</h3>
//               <p>{item.price}</p>
//               <Link to="/cart">
//               <button>Add to cart</button></Link>
//             </div>
//           ))}
               
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Products;


import React from "react";
import "./Products.css";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";

function Products({ products }) {
  const { addToCart } = useContext(CartContext);

  const location = useLocation();
  const selectedCategory = location.state?.category;

  console.log("Selected Category:", selectedCategory);

  const filteredProducts = selectedCategory
    ? products.filter((item) => item.category === selectedCategory)
    : products;

  return (
    <div className="main">
      <h1 className="h1">
        {selectedCategory ? selectedCategory.toUpperCase() : "ALL PRODUCTS"}
      </h1>
      <div className="productt-grid">
        {filteredProducts.map((item) => (
          <div key={item.id} className="productt-card">
            <img src={item.image} alt={item.name} width="150" />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            {/* <Link to="/cart">
              <button>Add to Cart</button>
            </Link> */}
            <Link to="/cart">
                          <button onClick={() => addToCart(item)}>Add to Cart</button>

            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
