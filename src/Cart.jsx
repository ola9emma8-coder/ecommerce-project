import React, { useEffect, useContext } from "react";
import { CartContext } from "./CartContext"; // make sure path is correct

function Cart() {
  const { cartItems } = useContext(CartContext);

  useEffect(() => {
    document.title = "Cart | Mart";
  }, []);

  if (cartItems.length === 0) {
    return <p className="text-center text-white font-semibold font-serif italic mt-10 text-4xl">Your cart is empty 😅</p>;
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-semibold text-white text-center font-serif italic capitalize mb-5">Your Cart</h1>
      {cartItems.map((item, index) => (
        <div
          key={index}
          className="flex justify-between mb-4 p-4 bg-gray-700 rounded-xl text-white"
        >
          <div>
            <h2 className="font-bold text-white italic font-serif text-xl">{item.name}</h2>
            <p className="font-bold text-white italic font-serif text-xl">Price: &#8358;{item.price}</p>
            <p className="font-bold text-white italic font-serif text-xl">Quantity: {item.quantity}</p>
          </div>
          <p className="text-white font-serif italic font-bold text-xl">
            Total: &#8358;{item.price * item.quantity}
          </p>
        </div>
      ))}
      <h2 className="text-2xl font-extrabold text-white text-center font-serif italic capitalize mt-5">
        Grand Total: &#8358;
        {cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
      </h2>
    </div>
  );
}

export default Cart;
