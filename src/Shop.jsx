import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Earbuds from "./assets/EarBuds.png";
import watch from "./assets/watch.jpeg";
import tecno from "./assets/tecno.jpeg";
import JBL from "./assets/JBL.jpeg";
import Speaker from "./assets/Speaker.jpeg";
import Oraimo from "./assets/Oraimo.jpeg";
import Charger from "./assets/Charger.jpeg";
import GoldChain from "./assets/GoldChain.jpeg";
import { useContext } from "react";
import { CartContext } from "./CartContext";

const productList = [
  { name: "Wireless Bluetooth Earbuds", price: 20000, img: Earbuds, buyRoute: "/BuyEarbuds" },
  { name: "Stainless Gold Wristwatch",  price: 80000, img: watch,   buyRoute: "/BuyWatch" },
  { name: "Tecno Premium Phone",        price: 170000, img: tecno,  buyRoute: "/BuyTecno" },
  { name: "JBL Quality HeadPhones",     price: 15000, img: JBL,     buyRoute: "/BuyJBL" },
  { name: "JBL Sound Quality Speaker",  price: 30000, img: Speaker, buyRoute: "/BuySpeaker" },
  { name: "Oraimo Quality Powerbank",   price: 17000, img: Oraimo,  buyRoute: "/BuyPowerbank" },
  { name: "Oraimo Quality Charger",     price: 4000,  img: Charger, buyRoute: "/BuyCharger" },
  { name: "24 Karat Gold Chain",        price: 30000, img: GoldChain, buyRoute: "/BuyChain" },
];

function Shop() {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [counts, setCounts] = useState(Array(productList.length).fill(0));

  useEffect(() => {
    document.title = "Shop | Mart";
  }, []);

  const increment = (index) => {
    setCounts((prev) => {
      const next = [...prev];
      if (next[index] < 5) {
        next[index]++;
      } else {
        alert("Sorry, we only have 5 of this item in stock");
      }
      return next;
    });
  };

  const decrement = (index) => {
    setCounts((prev) => {
      const next = [...prev];
      if (next[index] > 0) {
        next[index]--;
      } else {
        alert("Sorry, you can't buy negative items 😅");
      }
      return next;
    });
  };

  const handleBuyNow = (index) => {
    const { name, price, buyRoute } = productList[index];
    const quantity = counts[index];
    if (quantity === 0) {
      alert("Please select at least 1 item");
      return;
    }
    navigate(buyRoute, { state: { name, quantity, price } });
  };

  const handleAddToCart = (index) => {
    const { name, price } = productList[index];
    const quantity = counts[index];
    if (quantity === 0) {
      alert("Please select at least 1 item");
      return;
    }
    addToCart({ name, price, quantity });
    navigate("/Cart", { state: { name, quantity, price } });
  };

  return (
    <div className="min-h-screen bg-gray-900 pb-12">

      {/* ── HEADER ── */}
      <div className="w-full bg-gray-700 rounded-2xl py-4 px-6 mt-4 mx-auto
        max-w-[95%] sm:max-w-[90%]">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-amber-400 italic font-serif font-bold
            text-3xl sm:text-4xl lg:text-5xl">
            OE Mart
          </h1>
          <svg
            className="text-white w-8 h-8 sm:w-10 sm:h-10"
            xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 24 24"
            strokeWidth="1.5" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>
        </div>
        <p className="text-center text-white font-serif italic font-light
          text-sm sm:text-base mt-1">
          More sales, unlimited shopping
        </p>
      </div>

      {/* ── WELCOME TEXT ── */}
      <p className="text-center mt-5 text-white font-serif font-bold italic capitalize
        text-sm sm:text-base px-4">
        Welcome to OE Mart — satisfy your taste to the maximum. Order your favourite
        items from our shopping catalog below.
      </p>

      <h1 className="text-center text-amber-400 font-serif italic capitalize mt-3 font-bold
        text-3xl sm:text-4xl lg:text-5xl">
        Shop All Items
      </h1>

      {/* ── PRODUCT GRID ── */}
      <div className="grid gap-5 mt-6 px-4
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        max-w-[1400px] mx-auto">
        {productList.map((product, index) => (
          <div
            key={index}
            className="bg-gray-700 rounded-2xl flex flex-col items-center
              py-4 px-3 hover:shadow-[0_0_20px_#f59e0b] shadow-lg
              transition-all duration-300"
          >
            {/* Image */}
            <img
              src={product.img}
              className="w-32 h-32 object-contain"
            />

            {/* Name */}
            <h2 className="text-center font-serif font-bold text-white italic text-sm
              capitalize mt-3 px-2">
              {product.name}
            </h2>

            {/* Price */}
            <p className="text-amber-400 text-lg text-center italic font-serif font-bold mt-1">
              ₦{product.price.toLocaleString()}
            </p>

            {/* Counter */}
            <div className="flex items-center gap-5 mt-2">
              <button
                onClick={() => increment(index)}
                className="text-amber-400 cursor-pointer text-2xl font-serif font-bold
                  hover:text-amber-300 transition-colors"
              >
                +
              </button>
              <p className="text-white font-serif text-2xl font-bold w-6 text-center">
                {counts[index]}
              </p>
              <button
                onClick={() => decrement(index)}
                className="text-amber-400 cursor-pointer text-2xl font-serif font-bold
                  hover:text-amber-300 transition-colors"
              >
                −
              </button>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2 mt-3 w-full px-2">
              <button
                onClick={() => handleBuyNow(index)}
                className="flex-1 h-9 text-white font-extrabold rounded-2xl text-sm
                  bg-amber-400 hover:bg-amber-500 cursor-pointer
                  transition-all duration-300 hover:shadow-[0_0_10px_#f59e0b]"
              >
                Buy Now
              </button>
              <button
                onClick={() => handleAddToCart(index)}
                className="flex-1 h-9 text-white font-extrabold rounded-2xl text-sm
                  bg-gray-600 hover:bg-gray-500 border border-amber-400 cursor-pointer
                  transition-all duration-300"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;