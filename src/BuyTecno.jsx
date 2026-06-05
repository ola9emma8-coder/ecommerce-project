import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import watch from "./assets/watch.jpeg";
import tecno from "./assets/tecno.jpeg";
function BuyTecno() {
  useEffect(() => {
    document.title = "BuyTecno | Mart";
  }, []);

  const location = useLocation();
  const navigate = useNavigate();
  const { name, quantity, price } = location.state;
  const total = Number(price) * Number(quantity);
     const confirmOrder = () => {
    window.alert("Order Successful✅")
   };
  return (
    <div className="min-h-screen bg-gray-900 px-4 py-10 sm:px-8 flex flex-col items-center">

      {/* ── HEADER ── */}
      <h1 className="text-amber-400 font-serif font-bold italic mb-8
        text-3xl sm:text-4xl">
        OE Mart 🛒
      </h1>

      {/* ── ORDER CARD ── */}
      <div className="bg-gray-800 rounded-2xl w-full max-w-md px-6 py-8
        flex flex-col items-center gap-5
        hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300">

        {/* Product image */}
        <img
          src={tecno}
          className="w-36 sm:w-44 h-36 sm:h-44 object-cover rounded-2xl
            ring-2 ring-amber-400"
        />

        {/* Title */}
        <h2 className="text-white font-bold font-serif italic underline text-center
          text-2xl sm:text-3xl">
          Order Summary
        </h2>

        <hr className="border-gray-600 w-full" />

        {/* Order details */}
        <div className="flex flex-col gap-3 w-full">
          {[
            { label: "Product",        value: name },
            { label: "Quantity",       value: quantity },
            { label: "Price per item", value: `₦${Number(price).toLocaleString()}` },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex justify-between items-center bg-gray-700
                rounded-xl px-4 py-3"
            >
              <span className="text-gray-400 font-serif italic font-bold
                text-sm sm:text-base">
                {label}
              </span>
              <span className="text-white font-serif italic font-bold
                text-sm sm:text-base text-right">
                {value}
              </span>
            </div>
          ))}
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Total */}
        <div className="flex justify-between items-center w-full
          bg-gray-700 rounded-xl px-4 py-4">
          <span className="text-white font-serif italic font-bold
            text-base sm:text-lg">
            Total Price
          </span>
          <span className="text-amber-400 font-extrabold font-serif italic
            text-xl sm:text-2xl">
            ₦{total.toLocaleString()}
          </span>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col gap-3 w-full mt-2">
          <button onClick={confirmOrder}
            className="w-full h-11 rounded-2xl bg-amber-400 hover:bg-amber-500
              text-white font-extrabold font-serif italic text-lg
              hover:shadow-[0_0_20px_#f59e0b] shadow-lg
              transition-all duration-300 cursor-pointer"
          >
            Confirm Order ✅
          </button>
          <button
            onClick={() => navigate("/Shop")}
            className="w-full h-11 rounded-2xl bg-gray-700 hover:bg-gray-600
              text-white font-bold font-serif italic text-base
              border border-amber-400
              transition-all duration-300 cursor-pointer"
          >
            Continue Shopping 🛍️
          </button>
        </div>
      </div>
    </div>
  );
}

export default BuyTecno;