import React, {useEffect} from "react";
import tecno from "./assets/tecno.jpeg";
function Tecno(){
    useEffect(() => {
    document.title = "Tecno | Mart";
    }, []);
    const specifications = ["Brand:Tecno", "Display: Punch-hole full screen",
    "Rear Cameras: Triple camera setup", "Front Camera: Single punch-hole selfie camera",
    "Storage: 128GB (or your desired storage)", "RAM: 4GB / 6GB (your choice)",
    "Battery: 5000mAh (typical for Tecno)", "Operating System: Android",
    "Network: 4G LTE", "Features: Face unlock, fingerprint sensor, AI camera",
    "Color: Black / Graphite Gray"
    ];
    const reviews = ["Great phone for the price, the camera is sharp", "Battery lasts all day."];
    const listReviews = reviews.map(review => <li>{review}</li>)
    const listSpecifications = specifications.map(specification => <li>{specification}</li>)
    return(
    <div>
    <div className="block m-auto w-[500px] relative bottom-30 scale-[0.8] h-340 bg-gray-800 border-0 rounded-2xl">
    <img className="block m-auto w-[300px] relative top-10" src={tecno} />
    <h1 className="text-center underline mt-15 text-white font-semibold font-serif text-4xl italic">
    Product Name
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    Tecno Triple-Camera Smartphone (128GB)
    </p>

    <h1 className="text-center underline mt-10 text-white font-semibold font-serif text-4xl italic">
    Price
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    &#8358;170,000
    </p>

    <h1 className="text-center underline mt-10 text-white font-semibold font-serif text-4xl italic">
    Description
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    A sleek Tecno smartphone featuring a punch-hole display,<br/>
    powerful triple-camera system, large battery, and smooth<br/>
    performance — perfect for everyday use, gaming, and<br/>
    photography.<br/>
    </p>
    <h1 className="text-center underline mt-10 text-white font-semibold font-serif text-4xl italic">
    Specifications
    </h1>
    <ul className="text-center text-amber-400 font-serif italic font-bold">
    {listSpecifications}
    </ul>
    <h1 className="text-center underline mt-5 text-white font-semibold font-serif text-4xl italic">
   Ratings and Reviews
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    ⭐⭐⭐⭐☆ (4.4)
    </p>
    <ul className="text-center text-amber-400 font-serif font-bold italic">
   {listReviews}
   </ul>
    </div>
    </div>
    )
}
export default Tecno;
