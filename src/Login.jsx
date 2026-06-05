import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailPlaceholder, setEmailPlaceholder] = useState("Enter your email address");
  const [passwordPlaceholder, setPasswordPlaceholder] = useState("Enter your password");

  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login | Mart";
  }, []);

  const goToProfilePage = (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      window.alert("Please fill in all details");
      return;
    }
    window.alert("Details submitted successfully ✅");
    navigate("/profile", { state: { email } });
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-4 py-10">

      {/* ── LOGO ── */}
      <h1 className="text-amber-400 font-serif font-bold italic mb-8
        text-3xl sm:text-4xl">
        OE Mart 🛒
      </h1>

      {/* ── CARD ── */}
      <div className="bg-gray-800 rounded-2xl shadow-lg
        hover:shadow-[0_0_20px_#f59e0b] transition-all duration-300
        w-full max-w-sm sm:max-w-md px-6 py-8 flex flex-col gap-5">

        {/* Title */}
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-white font-serif font-bold italic underline
            text-2xl sm:text-3xl">
            Login
          </h1>
          <svg className="w-7 h-7 text-white" xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
          </svg>
        </div>

        {/* Email field */}
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-white font-serif font-bold italic
            text-base sm:text-lg">
            Email Address
            <svg className="w-5 h-5 text-white flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.839 2.51-4.66-2.51m0 0-1.023-.55a2.25 2.25 0 0 0-2.134 0l-1.022.55m0 0-4.661 2.51m16.5 1.615a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.844a2.25 2.25 0 0 1 1.183-1.981l7.5-4.039a2.25 2.25 0 0 1 2.134 0l7.5 4.039a2.25 2.25 0 0 1 1.183 1.98V19.5Z" />
            </svg>
          </label>
          <input
            type="email"
            value={email}
            placeholder={emailPlaceholder}
            onFocus={() => setEmailPlaceholder("")}
            onBlur={() => setEmailPlaceholder("Enter your email address")}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-11 rounded-2xl bg-gray-700 px-4
              text-white font-serif italic font-light text-sm sm:text-base
              placeholder:text-gray-400
              focus:outline-none focus:ring-2 focus:ring-amber-400
              transition-all duration-200"
          />
        </div>

        {/* Password field */}
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-white font-serif font-bold italic
            text-base sm:text-lg">
            Password
            <svg className="w-5 h-5 text-white flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
          </label>
          <input
            type="password"
            value={password}
            placeholder={passwordPlaceholder}
            onFocus={() => setPasswordPlaceholder("")}
            onBlur={() => setPasswordPlaceholder("Enter your password")}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-11 rounded-2xl bg-gray-700 px-4
              text-white font-serif italic font-light text-sm sm:text-base
              placeholder:text-gray-400
              focus:outline-none focus:ring-2 focus:ring-amber-400
              transition-all duration-200"
          />
        </div>

        {/* Login button */}
        <button
          onClick={goToProfilePage}
          className="w-full h-11 rounded-2xl mt-2 cursor-pointer
            bg-amber-400 hover:bg-amber-500 text-white font-bold text-lg
            font-serif italic hover:shadow-[0_0_20px_#f59e0b] shadow-lg
            transition-all duration-300"
        >
          Login
        </button>

        {/* Footer hint */}
        
      </div>
    </div>
  );
}

export default Login;