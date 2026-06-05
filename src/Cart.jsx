import React, { useEffect, useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {
  const { cartItems } = useContext(CartContext);

  useEffect(() => {
    document.title = "Cart | Mart";
  }, []);

  const grandTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const checkout = () =>{
    window.prompt("Are you sure you wanna checkout? input yes or no");
    window.alert("The cashier will arrive at your doorstep in some mins... to complete the purchase");
  };
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-4">
        <p className="text-6xl mb-4">😅</p>
        <p className="text-center text-white font-semibold font-serif italic
          text-2xl sm:text-3xl lg:text-4xl">
          Your cart is empty
        </p>
        <p className="text-gray-400 font-serif italic mt-3 text-base sm:text-lg text-center">
          Go back to the shop and add some items!
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-10 sm:px-8 md:px-12 lg:px-20">

      {/* ── HEADER ── */}
      <h1 className="font-semibold text-white text-center font-serif italic capitalize mb-6
        text-2xl sm:text-3xl lg:text-4xl">
        Your Cart 🛒
      </h1>

      {/* ── CART ITEMS ── */}
      <div className="flex flex-col gap-4 max-w-3xl mx-auto">
        {cartItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 p-4 bg-gray-700 rounded-2xl
              hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300
              sm:flex-row sm:justify-between sm:items-center"
          >
            {/* Item info */}
            <div className="flex flex-col gap-1">
              <h2 className="font-bold text-amber-400 italic font-serif
                text-base sm:text-lg lg:text-xl">
                {item.name}
              </h2>
              <p className="font-bold text-white italic font-serif
                text-sm sm:text-base">
                Price: ₦{item.price.toLocaleString()}
              </p>
              <p className="font-bold text-white italic font-serif
                text-sm sm:text-base">
                Quantity: {item.quantity}
              </p>
            </div>

            {/* Item total */}
            <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1">
              <p className="text-gray-400 font-serif italic text-xs sm:text-sm">
                Subtotal
              </p>
              <p className="text-amber-400 font-serif italic font-bold
                text-lg sm:text-xl">
                ₦{(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── GRAND TOTAL ── */}
      <div className="max-w-3xl mx-auto mt-6 bg-gray-700 rounded-2xl p-5
        flex flex-col items-center gap-2
        hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300">
        <p className="text-gray-300 font-serif italic text-sm sm:text-base">
          {cartItems.length} item{cartItems.length > 1 ? "s" : ""} in your cart
        </p>
        <h2 className="font-extrabold text-white text-center font-serif italic capitalize
          text-xl sm:text-2xl lg:text-3xl">
          Grand Total:{" "}
          <span className="text-amber-400">
            ₦{grandTotal.toLocaleString()}
          </span>
        </h2>
        <button onClick={checkout} className="mt-3 bg-amber-400 hover:bg-amber-500 text-white font-extrabold
          font-serif italic rounded-3xl px-10 h-10 text-base sm:text-lg
          hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;