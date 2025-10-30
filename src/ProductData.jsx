// src/ProductData.jsx
import iphone from './assets/iPhone15.webp';
import nike from './assets/Nike.avif';
import watch from './assets/smartwatch.webp';
import headphone from './assets/headphone.jfif';
import Facewash from './assets/facewash.webp'
import Sunscreen from './assets/sunscreen.jpg'
import Shirt from './assets/shirt.jfif'
import Pant from './assets/pant.webp'
import Mango from './assets/mango.webp'
import Apple from './assets/Apple.jfif'
import Lap from './assets/laptop.webp'
import Banana from './assets/banana.jpg'
import Powder from './assets/powder.webp'
import Tshirt from './assets/tshirt.webp'


const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: "$999",
    image: iphone,
    category: "electronics"
  },
  {
    id: 2,
    name: "Nike Shoes",
    price: "$120",
    image: nike,
    category: "clothing"
  },
  {
    id: 5,
    name: "Facewash",
    price: "$5",
    image: Facewash,
    category:"beauty"
  },
     {
    id: 9,
    name: "Mangoes",
    price: "$12",
    image: Mango,
    category:"groceries"
  },
     {
    id: 8,
    name: "Pant",
    price: "$85",
    image: Pant,
    category:"clothing"
  },
     {
    id: 10,
    name: "Apple",
    price: "$11",
    image: Apple ,
    category:"groceries"
  },
     {
    id: 11,
    name: "Laptop",
    price: "$125",
    image: Lap,
    category:"electronics"
  },
      {
    id: 12,
    name: "Banana",
    price: "$8",
    image: Banana,
    category:"groceries"
  },
      {
    id: 13,
    name: "Powder",
    price: "$9",
    image: Powder,
    category:"beauty"
  },
      {
    id: 7,
    name: "Tshirt",
    price: "$35",
    image: Tshirt,
    category:"beauty"
  },

  {
    id: 3,
    name: "Smart Watch",
    price: "$250",
    image: watch,
     category: "electronics"
  },
   {
    id: 6,
    name: "Sunscreen",
    price: "$4",
    image: Sunscreen,
    category:"beauty"
  },
  {
    id: 4,
    name: "Headphones",
    price: "$80",
    image: headphone,
     category: "electronics"
  },
   {
    id: 14,
    name: "Shirts",
    price: "$75",
    image: Shirt,
    category:"clothing"
  },
    
  
];

export default products;
