import React, {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import Earbuds from "./assets/EarBuds.png";
import watch from "./assets/watch.jpeg";
import tecno from "./assets/tecno.jpeg";
import JBL from "./assets/JBL.jpeg";
import Speaker from "./assets/Speaker.jpeg";
import Oraimo from "./assets/Oraimo.jpeg";
import Charger from "./assets/Charger.jpeg";
import GoldChain from "./assets/GoldChain.jpeg";
import { useContext } from "react";
import { CartContext } from "./CartContext";
 function Shop(){
    const { addToCart } = useContext(CartContext);
    useEffect(() => {
        document.title = "Shop | Mart"
    }, []);

    const handleAddToCart = (index, name, price) => {
        const quantity = counts[index];
    
        if (quantity === 0) {
            alert("Please select at least 1 item");
            return;
        }
    
        addToCart({
            name,
            price,
            quantity,
        });
    
        navigate("/Cart", {
            state: {
                name,
                quantity,
                price
            }
        });
    };
    

    const navigate = useNavigate();
    
    const [counts, setCounts] = useState([
        0, 
        0, 
        0, 
        0, 
        0, 
        0,
        0,
        0
    ]);
    const buyNowEarbuds = () => {
        const quantity = counts[0]; 
        const price = 20000;        
        const name = "Wireless Bluetooth Earbuds";
    
        if (quantity === 0) {
            alert("Please select at least 1 item");
            return;
        }
    
        navigate("/BuyEarbuds", {
            state: {
                name,
                quantity,
                price
            }
        });
    };

    const buyNowWatch = () => {
        const quantity = counts[1]; 
        const price = 80000;      
        const name = "Wireless Bluetooth Earbuds";
    
        if (quantity === 0) {
            alert("Please select at least 1 item");
            return;
        }
    
        navigate("/BuyWatch", {
            state: {
                name,
                quantity,
                price
            }
        });
    };
    
    const buyNowTecno = () => {
    const quantity = counts[2];
    const price = 170000;
    const name = "Tecno Premium Phone"

    if(quantity === 0){
        alert("You can't less pick than less than one");
        return;
    }

    navigate("/BuyTecno", {
    state: {
        name,
        quantity, 
        price
    }
    });
    };

    const buyNowJBL = () => {
    const quantity = counts[3];
    const price = 15000;
    const name = "JBL Quality HeadPhones";

    if(quantity === 0){
    window.alert("You can't pick less than one");
    return;
    }
    navigate("/BuyJBL", {
     state: {
     name, 
     quantity, 
     price
     }
    });
    };

    const buyNowSpeaker = () => {
    const quantity = counts[4];
    const price = 30000;
    const name = "JBL Sound Quality Speaker";

    if(quantity === 0){
    window.alert("You can't pick less than one item");
    return;
    }

    navigate("/BuySpeaker", {
    state: {
    name, 
    quantity, 
    price
    }
    });
    };

    const buyNowPowerbank = () => {
    const quantity = counts[5];
    const price = 17000;
    const name = "Oraimo Quality PowerBank";

    if(quantity === 0){
    window.alert("You can't select less than one item");
    return;
    }

    navigate("/BuyPowerbank", {
    state: {
    name, 
    quantity, 
    price
    }
    });
    };

    const buyNowCharger = () => {
    const quantity = counts[6];
    const price = 4000;
    const name = "Oraimo Quality Charger";

    if(quantity === 0){
    window.alert("You can't buy less than one item");
    return;
    }
    
    navigate("/BuyCharger", {
    state: {
    name,
    quantity,
    price
    }
    });
    };

    const buyNowChain = () => {
    const quantity = counts[7];
    const price = 30000;
    const name = "24 Karar Gold Chain";

    if(quantity === 0){
    window.alert("You can't buy less than one item");
    return;
    }

    navigate("/BuyChain", {
    state: {
    name,
    quantity, 
    price
    }
    });
    };
    
    const increment = (index) => {
        setCounts(prev => {
            const newArr = [...prev];
            if (newArr[index] < 5) {
                newArr[index]++;
            } else {
                alert("Sorry, we have only five of this item in stock");
            }
            return newArr;
        });
    };

   
    const decrement = (index) => {
        setCounts(prev => {
            const newArr = [...prev];
            if (newArr[index] > 0) {
                newArr[index]--;
            } else {
                alert("Sorry, you can't buy negative items 😅");
            }
            return newArr;
        });
    };

   

    return (
<div>
    <div className="w-full h-20 mt-5 lg:w-full md:w-full xl:w-full bg-gray-700 rounded-2xl border-0">
        <h1 className="text-center lg:ml-140 md:ml-70 xl:ml-140  text-amber-400 italic text-5xl font-serif flex items-center gap-1 font-bold">
            OE Mart
            <svg className="text-white w-10 -10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
        </h1>
        <p className="text-center text-white font-serif italic capitalize font-light text-lg">
            more sales, unlimited shopping
        </p>
    </div>

    <p className="text-center mt-5 text-white text-xl font-serif font-bold italic capitalize">
        - Welcome to OE Mart, satisfy your taste to the maximum, order your favourite items by making use of our<br/>
        - shopping catalogs
    </p>

    <h1 className="text-center text-amber-400 text-5xl font-serif italic capitalize mt-2 font-bold">
        Shop all items
    </h1>

   
    <section className="flex justify-center items-center mt-2 lg:gap-10 md:gap-2 xl:gap-10">


        
        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] xl:w-[300px] border-0">
            <img className="block m-auto w-[150px] mt-2" src={Earbuds} />
            <h1 className="text-center font-serif font-bold text-white italic text-md capitalize">Wireless Bluetooth Earbuds</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;20,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(0)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[0]}</p>
                <button onClick={() => decrement(0)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center mt-3 items-center gap-2">
                <button onClick={() => buyNowEarbuds(0)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all">Buy now</button>
                <button onClick={() => handleAddToCart(0, "Wireless Bluetooth Earbuds", 20000)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer duration-300">Add to cart</button>
            </div>
        </div>


        
        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] xl:w-[300px] border-0">
            <img className="block m-auto w-[150px] mt-2" src={watch} />
            <h1 className="text-center font-serif font-bold text-white italic text-md capitalize">Stainless Gold Wristwatch</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;80,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(1)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[1]}</p>
                <button onClick={() => decrement(1)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center mt-3 items-center gap-2">
                <button onClick={() => buyNowWatch(1)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Buy now</button>
                <button 
  onClick={() => handleAddToCart(1, "Stainless Gold Wristwatch", 80000)}
  className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400"
>
  Add to cart
</button>

            </div>
        </div>



        
        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] border-0">
            <img className="block m-auto w-[150px] mt-2" src={tecno} />
            <h1 className="text-center font-serif font-bold text-white italic text-md capitalize">Tecno Premium Phone</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;170,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(2)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[2]}</p>
                <button onClick={() => decrement(2)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center mt-3 items-center gap-2">
                <button onClick={() => buyNowTecno(2)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Buy now</button>
                <button onClick={() => handleAddToCart(2, "Tecno Premium Phone", 170000)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Add to cart</button>
            </div>
        </div>


        
        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] border-0">
            <img className="block m-auto w-[150px] mt-2" src={JBL} />
            <h1 className="text-center font-serif font-bold text-white italic text-md capitalize">JBL Quality HeadPhones</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;15,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(3)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[3]}</p>
                <button onClick={() => decrement(3)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center mt-3 items-center gap-2">
                <button onClick={() => buyNowJBL(3)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Buy now</button>
                <button onClick={() => handleAddToCart(3, "JBL Quality HeadPhones", 15000)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Add to cart</button>
            </div>
        </div>
    </section>


    
    <section className="flex justify-center items-center mt-2 lg:gap-10 md:gap-2 xl:gap-10">


        
        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] xl:w-[300px] border-0">
            <img className="block m-auto w-[150px] mt-2" src={Speaker} />
            <h1 className="text-center font-serif font-bold text-white italic text-md capitalize">JBL Sound Quality Speaker</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;30,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(4)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[4]}</p>
                <button onClick={() => decrement(4)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center mt-3 items-center gap-2">
                <button onClick={() => buyNowSpeaker(4)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Buy now</button>
                <button onClick={() => handleAddToCart(4, "JBL Sound Quality Speaker", 30000)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Add to cart</button>
            </div>
        </div>



        
        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] xl:w-[300px] border-0">
            <img className="block m-auto w-[150px] mt-2" src={Oraimo} />
            <h1 className="text-center font-serif font-bold text-white italic text-md capitalize">Oraimo Quality Powerbank</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;17,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(5)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[5]}</p>
                <button onClick={() => decrement(5)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center mt-3 items-center gap-2">
                <button onClick={() => buyNowPowerbank(5)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Buy now</button>
                <button  onClick={() => handleAddToCart(5, "Oraimo Quality Powerbank", 17000)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Add to cart</button>
            </div>
        </div>



        
        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] xl:w-[300px] border-0">
            <img className="block m-auto w-[290px] mt-2" src={Charger} />
            <h1 className="text-center font-serif font-bold text-white italic text-md lg:mt-0 md:mt-11 capitalize">Oraimo Quality Charger</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;4,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(6)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[6]}</p>
                <button onClick={() => decrement(6)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center lg:mt-3 md:mt-3 items-center gap-2">
                <button onClick={() => buyNowCharger(6)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Buy now</button>
                <button onClick={() => handleAddToCart(6, "Oraimo Quality Charger", 4000)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Add to cart</button>
            </div>
        </div>



        <div className="bg-gray-700 rounded-2xl lg:w-[300px] h-[320px] md:w-[300px] xl:w-[300px] border-0">
        <img className="block m-auto w-[130px] mt-2" src={GoldChain} />
            <h1 className="text-center font-serif font-bold text-white italic text-md lg:mt-5 md:mt-11 capitalize">24 Karat Gold Chain</h1>
            <p className="text-white text-lg text-center italic font-serif font-bold">&#8358;30,000</p>

            <div className="flex justify-center items-center gap-5">
                <button onClick={() => increment(7)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">+</button>
                <p className="text-white font-serif text-2xl font-bold">{counts[7]}</p>
                <button onClick={() => decrement(7)} className="text-amber-400 cursor-pointer text-2xl font-serif font-bold">-</button>
            </div>

            <div className="flex justify-center lg:mt-4 md:mt-3 items-center gap-2">
                <button onClick={() => buyNowChain(7)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Buy now</button>
                <button onClick={() => handleAddToCart(7, "24 Karat Gold Chain", 30000)} className="w-[50%] h-10 text-white font-extrabold rounded-2xl bg-amber-400 hover:bg-amber-500 cursor-pointer transition-all duration-300">Add to cart</button>
            </div>
        </div>
    </section>
</div>
    );
}

export default Shop;
