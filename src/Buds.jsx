import React, {useEffect} from "react";
import EarBuds from "./assets/EarBuds.png";
function Buds(){
useEffect(() => {
document.title = 'Buds | Mart';
}, []);
const specifications = ["Bluetooth 5.2", "24-hour battery life", "Fast charging", "Touch controls", "Water resistant(IPX5)"];
const reviews = ["Very classy and solid build. Worth the price.", "The gold finish is beautiful."]
const listSpecifications = specifications.map(specification => <li>{specification}</li>)
const listReviews = reviews.map(review => <li>{review}</li>)
return(
<div>
    <div className="block m-auto w-[500px] relative bottom-30 scale-[0.8] h-300 bg-gray-800 border-0 rounded-2xl">
    <img className="block m-auto w-[300px] relative top-10" src={EarBuds} />
    <h1 className="text-center underline mt-15 text-white font-semibold font-serif text-4xl italic">
    Product Name
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    Wireless Bluetooth Earbuds
    </p>

    <h1 className="text-center underline mt-5 text-white font-semibold font-serif text-4xl italic">
    Price
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    &#8358;20,000
    </p>

    <h1 className="text-center underline mt-5 text-white font-semibold font-serif text-4xl italic">
    Description
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    Experience premium sound quality with noise cancellation and long-lasting battery life.
    </p>
    
    <h1 className="text-center underline mt-5 text-white font-semibold font-serif text-4xl italic">
    Full Specifications
    </h1>
   <ul className="text-center text-amber-400 italic font-bold font-serif">
    {listSpecifications}</ul>

    <h1 className="text-center underline mt-5 text-white font-semibold font-serif text-4xl italic">
   Ratings and Reviews
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    ⭐⭐⭐⭐☆ (4.2)
    </p>
    <ul className="text-center text-amber-400 font-serif italic font-bold">
    {listReviews}
    </ul>
    </div>
</div>
)
};
export default Buds;