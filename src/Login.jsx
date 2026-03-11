import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Login(){
   useEffect(() => {
 document.title = "Login | Mart";
   }, []);
   const navigate = useNavigate();

   const goToProfilePage = (e) => {
    e.preventDefault();
    if(email === "" || password === ""){
     window.alert("Please Fill In All Details");
    }
     else if(email !== "" && password !== ""){
    window.alert("Details Submitted Successfully✅");
    navigate("/profile", {
      state: {email }   // sending email to profile page
    });
    }
    else{
    return;
    }
}
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   function handleEmailChange(event){
    setEmail(event.target.value);
   };
   function handlePasswordChange(event){
   setPassword(event.target.value);
   };
   const [placeholder, setPlaceholder] = useState("Enter Your Email Address");
   const [ph, setPh] = useState("Enter Your Password");
   return(
   <div>
   <h1 className="text-center mt-5 text-amber-400 text-4xl font-serif font-bold italic">OE Mart🛒</h1>
   <div className="block m-auto w-[500px] h-100 mt-10 bg-gray-800 border-0 rounded-2xl shadow-lg hover:shadow-amber-400 transition-all duration-300">
   <h1 className="text-center underline ml-50 flex items-center gap-1 text-white font-serif font-bold text-3xl italic">Login
   <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
</svg>
   </h1>
   <h1 className="text-center mt-5 ml-30 flex items-center gap-1 text-white font-serif font-bold text-3xl italic">
   Email Address <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.839 2.51-4.66-2.51m0 0-1.023-.55a2.25 2.25 0 0 0-2.134 0l-1.022.55m0 0-4.661 2.51m16.5 1.615a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.844a2.25 2.25 0 0 1 1.183-1.981l7.5-4.039a2.25 2.25 0 0 1 2.134 0l7.5 4.039a2.25 2.25 0 0 1 1.183 1.98V19.5Z" />
</svg>
   </h1>
   <input type="text" value={email} placeholder={placeholder} onFocus={() => setPlaceholder("")} onBlur={() => setPlaceholder("Please Enter Your Email Address")} onChange={handleEmailChange} className="block m-auto w-[80%] h-10 rounded-2xl mt-2 bg-gray-700 placeholder: text-center text-white font-serif italic font-light " />
   <h1 className="text-center mt-5 ml-40 flex items-center gap-1 text-white font-serif font-bold text-3xl italic">
   Password <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
</svg>
   </h1>
   <input type="password" value={password} placeholder={ph} onFocus={() => setPh("")} onBlur={() => setPh("Enter Your Password")} onChange={handlePasswordChange} className="block m-auto w-[80%] h-10 rounded-2xl mt-2 bg-gray-700 placeholder: text-center text-white font-serif italic font-light " />
   <button onClick={goToProfilePage} className="block m-auto rounded-2xl mt-5 cursor-pointer hover:bg-amber-500 w-[80%] h-10 bg-amber-400 text-white font-bold text-xl font-serif italic">Login</button>
   </div>
   </div>
   )
}
export default Login;