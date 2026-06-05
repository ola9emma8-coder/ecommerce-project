import React, { useEffect } from "react";
import tecno from "./assets/tecno.jpeg";

function Tecno() {
  useEffect(() => {
    document.title = "Tecno | Mart";
  }, []);

  const specifications = [
    "Brand: Tecno",
    "Display: Punch-hole full screen",
    "Rear Cameras: Triple camera setup",
    "Front Camera: Single punch-hole selfie camera",
    "Storage: 128GB (or your desired storage)",
    "RAM: 4GB / 6GB (your choice)",
    "Battery: 5000mAh",
    "Operating System: Android",
    "Network: 4G LTE",
    "Features: Face unlock, fingerprint sensor, AI camera",
    "Color: Black / Graphite Gray",
  ];

  const reviews = [
    { text: "Great phone for the price, the camera is sharp.", stars: "⭐⭐⭐⭐⭐" },
    { text: "Battery lasts all day.", stars: "⭐⭐⭐⭐☆" },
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

        {/* Image */}
        <img
          src={tecno}
          className="w-40 sm:w-52 h-40 sm:h-52 object-cover rounded-2xl
            ring-2 ring-amber-400"
        />

        {/* Name */}
        <div className="flex flex-col items-center gap-1 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Product Name
          </h2>
          <p className="text-amber-400 font-bold font-serif italic text-base sm:text-lg text-center">
            Tecno Triple-Camera Smartphone (128GB)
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
            ₦170,000
          </p>
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Description */}
        <div className="flex flex-col items-center gap-2 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Description
          </h2>
          <p className="text-amber-400 font-bold font-serif italic text-sm sm:text-base
            text-center leading-relaxed">
            A sleek Tecno smartphone featuring a punch-hole display, powerful
            triple-camera system, large battery, and smooth performance —
            perfect for everyday use, gaming, and photography.
          </p>
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Specifications */}
        <div className="flex flex-col items-center gap-3 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Specifications
          </h2>
          <ul className="flex flex-col gap-2 w-full">
            {specifications.map((spec, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-amber-400 font-bold
                  font-serif italic text-sm sm:text-base"
              >
                <span className="text-green-400 text-lg flex-shrink-0 mt-0.5">✓</span>
                {spec}
              </li>
            ))}
          </ul>
        </div>

        <hr className="border-gray-600 w-full" />

        {/* Ratings & Reviews */}
        <div className="flex flex-col items-center gap-3 w-full">
          <h2 className="text-white font-semibold font-serif italic underline
            text-xl sm:text-2xl">
            Ratings & Reviews
          </h2>
          <p className="text-amber-400 font-bold font-serif italic text-lg sm:text-xl">
            ⭐⭐⭐⭐☆{" "}
            <span className="text-gray-400 text-sm">(4.4)</span>
          </p>
          <div className="flex flex-col gap-3 w-full">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-gray-700 rounded-xl px-4 py-3 flex flex-col gap-1
                  hover:shadow-[0_0_10px_#f59e0b] transition-all duration-300"
              >
                <p className="text-sm">{review.stars}</p>
                <p className="text-amber-400 font-serif italic font-bold
                  text-sm sm:text-base">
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

export default Tecno;