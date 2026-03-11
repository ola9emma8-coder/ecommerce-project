import React, {useEffect} from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import mart from "./assets/mart.png";
import Earbuds from "./assets/Earbuds.png";
import watch from "./assets/watch.jpeg";
import tecno from "./assets/tecno.jpeg";
import { FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa";
function Home(){
const [email, setEmail] = useState("");
const [placeholder, setPlaceholder] = useState("Please Enter Your Email Address");
function handleEmailChange(event){
 setEmail(event.target.value);
};
const navigate = useNavigate();
const goShopping = () => {
    navigate("/Shop");
};
const goToBudsPage = () => {
 navigate("/Buds");
};
const goToWatchPage = () => {
navigate("/Watch");
};
const goToTecnoPage = () => {
navigate("/Tecno");
};
const subscribe = () => {
if(email === ""){
    window.alert("Please Fill In Your Email");
}
else if(email !== ""){
 window.alert("Subscribed Successfully✅");
}
else{
return;
}

};
const goToWhatsApp = () => {
window.open("https://wa.me/2347086575277", "_blank", "noopener,noreferrer");
};
const goToTwitter = () => {
window.open("https://twitter.com/@olaemmma", "_blank", "noopener,noreferrer");
};
const goToInstagram = () => {
window.open("https://www.instagram.com/olaemma15", "_blank", "noopener,noreferrer");
};
useEffect(() => {
document.title = "Home | Mart";
}, []);
return(
    <div>
    <header className=" flex justify-center border-0 bg-gray-800 w-full h-10 fixed rounded-3xl items-center gap-200 lg:gap-200 md:gap-50 xl:gap-200">
    <div className="flex items-center gap-1 italic text-lg text-white font-bold font-serif capitalize hover:text-amber-400 cursor-pointer">
    OE Mart <svg className="text-white w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
</svg>
</div>
<nav className="flex items-center gap-1">
<Link to ="/" className="text-white italic text-lg font-bold capitalize font-serif flex items-center gap-1 hover:text-amber-400 cursor-pointer">
Home <svg className="text-white w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
</svg> | </Link>
<Link to = "/Shop" className="text-white italic text-lg font-bold capitalize font-serif flex items-center gap-1 hover:text-amber-400 cursor-pointer">
Shop <svg className="text-white w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
</svg> | </Link>
<Link to = "/Cart" className="text-white italic text-lg font-bold capitalize font-serif flex items-center gap-1 hover:text-amber-400 cursor-pointer">
Cart <svg className="text-white w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
</svg> | </Link>
<Link to ="/Login" className="text-white italic text-lg font-bold capitalize font-serif flex items-center gap-1 hover:text-amber-400 cursor-pointer">
Login <svg className="text-white w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
</svg>
</Link>
</nav>
    </header>
    <hr className="text-white" />
<section className="flex justify-center mt-10 gap-20 items-center lg:flex-col md:flex-col">
<div>
<h1 className="text-5xl font-extrabold font-serif italic text-white capitalize first-letter:text-7xl first-letter:text-amber-400">
shop premium accessories
</h1> <br />
<p className="text-gray-300 text-lg italic text-center mb-6">
discover stylish essentials that elevate your look - only at OE Mart
</p> <br />
<button onClick={goShopping} className="rounded-3xl block m-auto bg-amber-400 italic hover:bg-amber-500 cursor-pointer w-[30%] h-10 border-0 text-white text-lg font-serif font-bold capitalize
 hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300">Shop now</button>
</div>
<img className="w-100" src={mart} />
</section>

<h1 id="testimony" className="text-white text-center underline mt-5 font-bold italic font-serif text-3xl">Top Products</h1>
<div className="flex justify-center lg:gap-20 md:gap-1 xl:gap-20 mt-5 items-center">
<div className="bg-gray-800 border-0 w-[300px] h-80 rounded-3xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<img className="block m-auto w-[200px] relative top-3" src={Earbuds} />
<p className="text-center italic font-semibold mt-5 font-serif text-amber-400 text-3xl">
&#8358;20,000
</p>
<button onClick={goToBudsPage} className="block m-auto mt-3 text-white font-serif italic font-bold rounded-3xl bg-amber-400 hover:bg-amber-500 cursor-pointer w-[70%] h-10 border-0 text-lg">View Details</button>
</div>



<div className="bg-gray-800 border-0 w-[300px] h-80 rounded-3xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<img className="block m-auto w-[200px] relative top-3" src={watch} />
<p className="text-center italic font-semibold mt-5 font-serif text-amber-400 text-3xl">
&#8358;40,000
</p>
<button onClick={goToWatchPage} className="block m-auto mt-3 text-white font-serif italic font-bold rounded-3xl bg-amber-400 hover:bg-amber-500 cursor-pointer w-[70%] h-10 border-0 text-lg">View Details</button>
</div>





<div className="bg-gray-800 border-0 w-[300px] h-80 rounded-3xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<img className="block m-auto w-[200px] relative top-3" src={tecno} />
<p className="text-center italic font-semibold mt-5 font-serif text-amber-400 text-3xl">
&#8358;170,000
</p>
<button onClick={goToTecnoPage} className="block m-auto mt-3 text-white font-serif italic font-bold rounded-3xl bg-amber-400 hover:bg-amber-500 cursor-pointer w-[70%] h-10 border-0 text-lg">View Details</button>
</div>
</div>

<section className="border-0 block m-auto bg-gray-800 mt-10 w-[80%] h-50 rounded-3xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<h1 id="testimony" className="text-center text-white font-semibold font-serif text-4xl italic">
Testimonials🎤
</h1>
<div className="flex flex-col gap-0 mt-10 items-center">
<p className="text-center text-white font-serif font-semibold capitalize text-lg">
Love the Earbuds i bought-Great Quality!💪
</p>
<p className="text-center text-white font-serif font-semibold capitalize text-lg">
Fast Delivery and Amazing customer service😃
</p>
</div>
<h2 className="text-center text-amber-400 mt-3 font-extrabold font-serif text-4xl **:italic">
- OE Olamide
</h2>
</section>

<section className="border-0 block m-auto bg-gray-800 mt-10 w-[510px] h-100 rounded-2xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<h1 id="testimony" className="text-center text-white font-semibold font-serif text-4xl italic">
Newsletter-Sign Up📰
</h1>
<p className="text-center text-amber-400 mt-10 font-serif font-semibold capitalize text-3xl">
Join our mailing list for new arrivals and discounts!
</p>
<p className="text-center mt-5 text-white font-serif font-semibold capitalize text-xl">
Kindly make use of the input field below and the suscribe button below!
</p>
<input type="text" onChange={handleEmailChange} value={email} placeholder={placeholder} onFocus={() => setPlaceholder("")} onBlur={() => setPlaceholder("Please Enter Your Email Address")} className="border-0 bg-gray-700 w-[80%] mt-3 rounded-3xl h-10 block m-auto placeholder:text-white font-serif font-light text-center capitalize"/>
<p className="text-amber-400 text-lg text-center font-serif font-bold">
{email}
</p>
<button onClick={subscribe} className="bg-amber-400 mt-5 text-white text-xl font-extrabold text-center font-serif rounded-3xl w-[70%] h-10 block m-auto hover:bg-amber-500 shadow-lg hover:shadow-amber-500 transition-all duration-300 ease-in-out cursor-pointer">
    Subscribe <span className="text-xl">🔔</span>
</button>
</section>

<section className="flex justify-center items-center mt-10 gap-20">
<h1 className="text-white font-semibold text-3xl font-serif italic">
About OE Mart
</h1>
<span className="text-white font-semibold text-xl">||</span>
<p className="text-white font-light text-3xl font-serif italic">
At OE Mart, we bring you high-quality accessories<br /> at unbeatable prices — crafted for<br /> comfort, style, and tech lovers.
</p>
</section>
<h1 id="testimony" className="text-4xl text-center mt-10 font-bold 
text-white">
  Social Media Links📞
</h1>
<div className="flex justify-center mt-5 items-center lg:gap-20 md:gap-1 xl:gap-20">
<div className="bg-gray-800 border-0 w-[300px] h-80 rounded-3xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<FaWhatsapp className="text-green-500 text-8xl block m-auto mt-2" />
<h1 className="text-amber-400 mt-5 text-center text-2xl font-serif italic font-bold">
WhatsApp
</h1>
<p className="text-center mt-5 text-white italic font-serif font-light text-lg capitalize">
Hit me up for deals<br/>by making use of<br/>the button below
</p>
<button onClick={goToWhatsApp} className="bg-amber-400 mt-3 text-white text-xl font-extrabold text-center font-serif rounded-3xl w-[70%] h-10 block m-auto hover:bg-amber-500 shadow-lg hover:shadow-amber-500 transition-all duration-300 ease-in-out cursor-pointer">Click Me</button>
</div>
<div className="bg-gray-800 border-0 w-[300px] h-80 rounded-3xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<FaInstagram className="text-pink-400 text-8xl block m-auto mt-2" />
<h1 className="text-amber-400 mt-5 text-center text-2xl font-serif italic font-bold">
Instagram
</h1>
<p className="text-center mt-5 text-white italic font-serif font-light text-lg capitalize">
Get to know me better <br /> by making use of <br />the button below
</p>
<button onClick={goToInstagram} className="bg-amber-400 mt-3 text-white text-xl font-extrabold text-center font-serif rounded-3xl w-[70%] h-10 block m-auto hover:bg-amber-500 shadow-lg hover:shadow-amber-500 transition-all duration-300 ease-in-out cursor-pointer">Click Me</button>
</div>
<div className="bg-gray-800 border-0 w-[300px] h-80 rounded-3xl hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300 cursor-pointer">
<FaTwitter className="text-blue-400 text-8xl block m-auto mt-2" />
<h1 className="text-amber-400 mt-5 text-center text-2xl font-serif italic font-bold">
Twitter
</h1>
<p className="text-center mt-5 text-white italic font-serif font-light text-lg capitalize">
Widen the bird's mouth<br /> by making use of <br />the button below
</p>
<button onClick={goToTwitter} className="bg-amber-400 mt-3 text-white text-xl font-extrabold text-center font-serif rounded-3xl w-[70%] h-10 block m-auto hover:bg-amber-500 shadow-lg hover:shadow-amber-500 transition-all duration-300 ease-in-out cursor-pointer">Click Me</button>
</div>
</div>
<footer className="text-center text-xl text-gray-400 py-4">
      © {new Date().getFullYear()} OE Mart. All rights reserved.
      <div className="flex justify-center gap-1 items-center">
      <p className="text-gray-400 text-xl font-serif italic">Terms |</p> 
      <p className="text-gray-400 text-xl font-serif italic">Privacy |</p> 
      <p className="text-gray-400 text-xl font-serif italic">Contact </p> 
      </div>
    </footer>
    </div>
)
}
export default Home;