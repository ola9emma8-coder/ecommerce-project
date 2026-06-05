import React, { useEffect } from "react";
import EarBuds from "./assets/EarBuds.png";

function Buds() {
  useEffect(() => {
    document.title = "Buds | Mart";
  }, []);

  const specifications = [
    "Bluetooth 5.2",
    "24-hour battery life",
    "Fast charging",
    "Touch controls",
    "Water resistant (IPX5)",
  ];

  const reviews = [
    { text: "Very classy and solid build. Worth the price.", stars: "⭐⭐⭐⭐⭐" },
    { text: "The gold finish is beautiful.", stars: "⭐⭐⭐⭐☆" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-10 sm:px-8">

      {/* ── HEADER ── */}
      <h1 className="text-center text-amber-400 font-serif font-bold italic mb-8
        text-3xl sm:text-4xl">
        OE Mart 🛒
      </h1>

      {/* ── PRODUCT CARD ── */}
      <div className="bg-gray-800 rounded-2xl mx-auto w-full max-w-lg
        px-6 py-8 flex flex-col items-center gap-6
        hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300">

        {/* Product image */}
        <img
          src={EarBuds}
          className="w-40 sm:w-52 object-contain"
        />

        {/* Name */}
        <div className="flex flex-col items-center gap-1 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Product Name
          </h2>
          <p className="text-amber-400 font-bold font-serif italic text-base sm:text-lg text-center">
            Wireless Bluetooth Earbuds
          </p>
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Price */}
        <div className="flex flex-col items-center gap-1 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Price
          </h2>
          <p className="text-amber-400 font-bold font-serif italic text-base sm:text-lg">
            ₦20,000
          </p>
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Description */}
        <div className="flex flex-col items-center gap-2 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Description
          </h2>
          <p className="text-amber-400 font-bold font-serif italic text-sm sm:text-base text-center">
            Experience premium sound quality with noise cancellation and
            long-lasting battery life.
          </p>
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Specifications */}
        <div className="flex flex-col items-center gap-3 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Full Specifications
          </h2>
          <ul className="flex flex-col gap-2 w-full">
            {specifications.map((spec, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-amber-400 font-bold
                  font-serif italic text-sm sm:text-base"
              >
                <span className="text-green-400 text-lg flex-shrink-0">✓</span>
                {spec}
              </li>
            ))}
          </ul>
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Ratings */}
        <div className="flex flex-col items-center gap-3 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Ratings & Reviews
          </h2>
          <p className="text-amber-400 font-bold font-serif italic text-lg sm:text-xl">
            ⭐⭐⭐⭐☆{" "}
            <span className="text-gray-400 text-sm">(4.2)</span>
          </p>
          <div className="flex flex-col gap-3 w-full">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-gray-700 rounded-xl px-4 py-3 flex flex-col gap-1
                  hover:shadow-[0_0_10px_#f59e0b] transition-all duration-300"
              >
                <p className="text-sm">{review.stars}</p>
                <p className="text-amber-400 font-serif italic font-bold text-sm sm:text-base">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Buds;