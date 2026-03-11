import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Speaker from "./assets/Speaker.jpeg";
function BuySpeaker(){
    useEffect(() => {
    document.title = "BuySpeaker | Mart";
    }, []);
    const location = useLocation();
    const {name, quantity, price} = location.state;
    const total = Number(quantity) * Number(price);
    return(
        <div>
        <img className="block m-auto mt-5 w-[200px]" src={Speaker} />
        <h1 className="text-3xl underline text-center font-serif italic text-white font-bold mb-5">Order Summary</h1>
        
                    <p className="text-center text-white font-serif italic font-bold capitalize">
                        <b>Product:</b> {name}</p>
                    <p className="text-center text-white font-serif italic font-bold capitalize">
                        <b>Quantity:</b> {quantity}</p>
                    <p className="text-center text-white font-serif italic font-bold capitalize">
                        <b>Price per item:</b> ₦{price}</p>
        
                    <h2 className="text-2xl font-bold text-center text-white font-serif italic capitalize mt-5">
                        Total Price: ₦{total}
                    </h2>
        </div>
    )
}
export default BuySpeaker;