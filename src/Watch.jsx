import React, {useEffect} from "react";
import watch from "./assets/watch.jpeg";
function Watch(){
useEffect(() => {
document.title = "Watch | Mart";
}, []);
const specifications = ["Brand: Casio (as shown on the dial)",
"Material: Stainless Steel (Gold-plated)",
"Water Resistance: 30M",
"Display: Analog",
"Dial Color: Gold",
"Strap Type: Metal link band",
"Movement: Quartz",
"Features: Date display, durable clasp",
"Gender: Unisex"
];
const reviews = ["Very classy and solid build. Worth the price.","The gold finish is beautiful." ];
const listReviews = reviews.map(review => <li>{review}</li> )
const listSpecifications = specifications.map(specification => <li>{specification}</li> )
return(
<div>
<div className="block m-auto w-[500px] h-310 relative bottom-30 scale-[0.8] bg-gray-800 border-0 rounded-2xl">
<img className="w-[300px] block m-auto relative top-10" src={watch} />
<h1 className="text-center underline mt-15 text-white font-semibold font-serif text-4xl italic">
    Product Name
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    Casual Gold Stainless Steel WristWatch
    </p>

    <h1 className="text-center underline mt-10 text-white font-semibold font-serif text-4xl italic">
    Price
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    &#8358;40,000
    </p>

    <h1 className="text-center underline mt-10 text-white font-semibold font-serif text-4xl italic">
    Description
    </h1>
    <p className="text-center mb-10 text-amber-400 font-bold font-serif italic text-lg">
    A luxury-style gold wristwatch built with a stainless-steel strap,<br/>
    precise analog movement, and water resistance up to 30<br/>
    meters. Perfect for formal and casual outfits.<br/>
    </p>

    <h1 className="text-center underline mt-10 text-white font-semibold font-serif text-4xl italic">
    Specifications
    </h1>
    <ul className="text-center text-amber-400 italic font-bold font-serif">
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
export default Watch;