import React from "react"; 
import {Routes, Route} from "react-router-dom";
import Home from "./Home.jsx";
import Shop from "./Shop.jsx";
import Cart from "./Cart.jsx";
import Login from "./Login.jsx";
import Buds from "./Buds.jsx";
import Watch from "./Watch.jsx";
import Tecno from "./Tecno.jsx";
import Profile from "./Profile.jsx";
import BuyEarbuds from "./BuyEarbuds.jsx";
import BuyWatch from "./BuyWatch.jsx";
import BuyTecno from "./BuyTecno.jsx";
import BuyJBL from "./BuyJBL.jsx";
import BuySpeaker from "./BuySpeaker.jsx";
import BuyPowerbank from "./BuyPowerbank.jsx";
import BuyCharger from "./BuyCharger.jsx";
import BuyChain from "./BuyChain.jsx";
import CartContext  from "./CartContext.jsx";
function App(){
  return(
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Shop" element={<Shop />} />
      <Route path="/Cart" element={<Cart />} />
      <Route path ="/Login" element={<Login />} />
      <Route path ="/Buds" element={<Buds />} />
      <Route path = "/Watch" element={<Watch />} />
      <Route path = "/Tecno" element={<Tecno />} />
      <Route path ="/Profile" element={<Profile />} />
      <Route path = "/BuyEarbuds" element={<BuyEarbuds />} />
      <Route path = "/BuyWatch" element={<BuyWatch />} />
      <Route path = "/BuyTecno" element={<BuyTecno />} />
      <Route path = "BuyJBL" element={<BuyJBL />} />
      <Route path = "/BuySpeaker" element={<BuySpeaker />} />
      <Route path = "/BuyPowerbank" element={<BuyPowerbank />} />
      <Route path = "/BuyCharger" element={<BuyCharger />} />
      <Route path ="/BuyChain" element={<BuyChain />} />
      <Route path = "/CartContext" element={<CartContext />} />
    </Routes>
  );
}
export default App;