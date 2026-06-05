import React, { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import mart from "./assets/mart.png";
import Earbuds from "./assets/Earbuds.png";
import watch from "./assets/watch.jpeg";
import tecno from "./assets/tecno.jpeg";
import { FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Home() {
  const [email, setEmail] = useState("");
  const [placeholder, setPlaceholder] = useState("Enter your email address");

  const navigate = useNavigate();

  const goShopping = () => navigate("/Shop");
  const goToBudsPage = () => navigate("/Buds");
  const goToWatchPage = () => navigate("/Watch");
  const goToTecnoPage = () => navigate("/Tecno");

  const subscribe = () => {
    if (email === "") {
      window.alert("Please fill in your email");
    } else {
      window.alert("Subscribed Successfully ✅");
    }
  };

  const goToWhatsApp = () =>
    window.open("https://wa.me/2347086575277", "_blank", "noopener,noreferrer");
  const goToTwitter = () =>
    window.open("https://twitter.com/@olaemmma", "_blank", "noopener,noreferrer");
  const goToInstagram = () =>
    window.open("https://www.instagram.com/olaemma15", "_blank", "noopener,noreferrer");

  useEffect(() => {
    document.title = "Home | Mart";
  }, []);

  const products = [
    { img: Earbuds, price: "₦20,000", onClick: goToBudsPage },
    { img: watch,   price: "₦40,000", onClick: goToWatchPage },
    { img: tecno,   price: "₦170,000", onClick: goToTecnoPage },
  ];

  const socials = [
    {
      icon: <FaWhatsapp className="text-green-500 text-7xl sm:text-8xl mx-auto mt-4" />,
      label: "WhatsApp",
      desc: "Hit me up for deals by making use of the button below",
      onClick: goToWhatsApp,
    },
    {
      icon: <FaInstagram className="text-pink-400 text-7xl sm:text-8xl mx-auto mt-4" />,
      label: "Instagram",
      desc: "Get to know me better by making use of the button below",
      onClick: goToInstagram,
    },
    {
      icon: <FaTwitter className="text-blue-400 text-7xl sm:text-8xl mx-auto mt-4" />,
      label: "Twitter",
      desc: "Widen the bird's mouth by making use of the button below",
      onClick: goToTwitter,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900">

      {/* ── NAVBAR ── */}
      <header className="flex justify-between items-center bg-gray-800 w-full h-14 fixed top-0 z-50 px-4 sm:px-8">
        {/* Logo */}
        <div className="flex items-center gap-1 italic text-base sm:text-lg text-white font-bold font-serif hover:text-amber-400 cursor-pointer">
          OE Mart
          <svg className="w-5 h-5 sm:w-6 sm:h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>
        </div>

        {/* Nav links */}
        <nav className="flex items-center gap-2 sm:gap-4">
          {[
            { to: "/", label: "Home" },
            { to: "/Shop", label: "Shop" },
            { to: "/Cart", label: "Cart" },
            { to: "/Login", label: "Login" },
          ].map(({ to, label }) => (
            <Link
              key={label}
              to={to}
              className="text-white italic text-sm sm:text-base font-bold font-serif hover:text-amber-400 transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      {/* ── HERO ── */}
      <section className="flex flex-col-reverse items-center justify-center gap-8 pt-24 pb-10 px-6
        sm:flex-col-reverse sm:pt-28
        md:flex-row md:gap-12 md:px-12
        lg:flex-row lg:gap-20 lg:px-20">
        <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-lg">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif italic text-white capitalize first-letter:text-5xl sm:first-letter:text-7xl first-letter:text-amber-400">
            Shop premium accessories
          </h1>
          <p className="text-gray-300 text-base sm:text-lg italic mt-4">
            Discover stylish essentials that elevate your look — only at OE Mart
          </p>
          <button
            onClick={goShopping}
            className="mt-6 rounded-3xl bg-amber-400 hover:bg-amber-500 cursor-pointer
              px-8 h-10 text-white text-lg font-serif font-bold italic
              hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300"
          >
            Shop Now
          </button>
        </div>
        <img
          src={mart}
          className="w-48 sm:w-64 md:w-80 lg:w-96 object-contain"
        />
      </section>

      {/* ── TOP PRODUCTS ── */}
      <h1 className="text-white text-center underline mt-6 font-bold italic font-serif
        text-2xl sm:text-3xl">
        Top Products
      </h1>

      <div className="flex flex-col items-center gap-6 mt-6 px-6
        sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
        {products.map(({ img, price, onClick }, i) => (
          <div
            key={i}
            className="bg-gray-800 w-full max-w-[280px] h-72 rounded-3xl
              hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer
              flex flex-col items-center justify-center"
          >
            <img src={img} className="w-44 object-contain" />
            <p className="text-center italic font-semibold mt-4 font-serif text-amber-400 text-2xl">
              {price}
            </p>
            <button
              onClick={onClick}
              className="mt-3 text-white font-serif italic font-bold rounded-3xl
                bg-amber-400 hover:bg-amber-500 cursor-pointer px-6 h-9 text-base
                hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* ── TESTIMONIALS ── */}
      <section className="mx-auto bg-gray-800 mt-10 px-6 py-6 rounded-3xl
        hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300
        w-[90%] sm:w-[80%] md:w-[70%]">
        <h1 className="text-center text-white font-semibold font-serif italic
          text-2xl sm:text-3xl lg:text-4xl">
          Testimonials 🎤
        </h1>
        <div className="flex flex-col gap-2 mt-6 items-center">
          <p className="text-center text-white font-serif font-semibold capitalize text-base sm:text-lg">
            Love the Earbuds I bought — Great Quality! 💪
          </p>
          <p className="text-center text-white font-serif font-semibold capitalize text-base sm:text-lg">
            Fast Delivery and Amazing customer service 😃
          </p>
        </div>
        <h2 className="text-center text-amber-400 mt-4 font-extrabold font-serif italic
          text-2xl sm:text-3xl lg:text-4xl">
          — OE Olamide
        </h2>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="mx-auto bg-gray-800 mt-10 px-6 py-8 rounded-2xl
        hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300
        w-[90%] sm:w-[80%] md:w-[60%] lg:w-[500px]">
        <h1 className="text-center text-white font-semibold font-serif italic
          text-2xl sm:text-3xl lg:text-4xl">
          Newsletter Sign Up 📰
        </h1>
        <p className="text-center text-amber-400 mt-6 font-serif font-semibold capitalize
          text-lg sm:text-xl lg:text-2xl">
          Join our mailing list for new arrivals and discounts!
        </p>
        <p className="text-center mt-3 text-white font-serif font-semibold capitalize
          text-sm sm:text-base">
          Use the input field and subscribe button below!
        </p>
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder={placeholder}
          onFocus={() => setPlaceholder("")}
          onBlur={() => setPlaceholder("Enter your email address")}
          className="border-0 bg-gray-700 w-[85%] mt-4 rounded-3xl h-10 block mx-auto
            placeholder:text-gray-400 font-serif text-white text-center text-sm
            focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        {email && (
          <p className="text-amber-400 text-sm text-center font-serif font-bold mt-1">
            {email}
          </p>
        )}
        <button
          onClick={subscribe}
          className="bg-amber-400 mt-5 text-white text-lg font-extrabold font-serif
            rounded-3xl w-[70%] h-10 block mx-auto hover:bg-amber-500
            shadow-lg hover:shadow-amber-500 transition-all duration-300 cursor-pointer"
        >
          Subscribe 🔔
        </button>
      </section>

      {/* ── ABOUT ── */}
      <section className="flex flex-col items-center gap-4 mt-10 px-6 text-center
        md:flex-row md:justify-center md:gap-8 md:text-left">
        <h1 className="text-white font-semibold font-serif italic text-2xl sm:text-3xl">
          About OE Mart
        </h1>
        <span className="hidden md:block text-white font-semibold text-xl">||</span>
        <p className="text-white font-light font-serif italic text-lg sm:text-xl lg:text-2xl max-w-md">
          At OE Mart, we bring you high-quality accessories at unbeatable prices
          — crafted for comfort, style, and tech lovers.
        </p>
      </section>

      {/* ── SOCIAL MEDIA ── */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl text-center mt-10 font-bold text-white px-4">
        Social Media Links 📞
      </h1>

      <div className="flex flex-col items-center gap-6 mt-6 px-6
        sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
        {socials.map(({ icon, label, desc, onClick }, i) => (
          <div
            key={i}
            className="bg-gray-800 w-full max-w-[280px] h-72 rounded-3xl
              hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300
              flex flex-col items-center"
          >
            {icon}
            <h1 className="text-amber-400 mt-3 text-center text-xl font-serif italic font-bold">
              {label}
            </h1>
            <p className="text-center mt-3 text-white italic font-serif font-light text-sm px-4">
              {desc}
            </p>
            <button
              onClick={onClick}
              className="bg-amber-400 mt-3 text-white text-base font-extrabold font-serif
                rounded-3xl px-8 h-9 hover:bg-amber-500
                shadow-lg hover:shadow-amber-500 transition-all duration-300 cursor-pointer"
            >
              Click Me
            </button>
          </div>
        ))}
      </div>

      {/* ── FOOTER ── */}
      <footer className="text-center text-base sm:text-xl text-gray-400 py-6 mt-10">
        © {new Date().getFullYear()} OE Mart. All rights reserved.
        <div className="flex justify-center gap-2 items-center mt-1">
          <p className="text-gray-400 font-serif italic">Terms |</p>
          <p className="text-gray-400 font-serif italic">Privacy |</p>
          <p className="text-gray-400 font-serif italic">Contact</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;