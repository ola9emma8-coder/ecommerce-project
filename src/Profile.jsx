import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();
  const email = location.state?.email || "Unknown User";

  useEffect(() => {
    document.title = "Profile | Mart";
  }, []);

  const [showBalance, setShowBalance] = useState(true);
  const [balance, setBalance] = useState(10000000);
  const [deposit, setDeposit] = useState("");
  const [ph, setPh] = useState("Enter your deposit amount");

  const updateBalance = () => {
    if (deposit === "") {
      alert("Please kindly input an amount");
      return;
    }
    const dep = Number(deposit);
    if (dep <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    setBalance((prev) => prev + dep);
    setDeposit("");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col px-4 py-6 sm:px-8">

      {/* ── HEADER ── */}
      <header className="w-full bg-gray-700 rounded-2xl py-4 px-6
        flex flex-col items-center gap-1
        hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300">
        <h1 className="text-amber-400 font-serif font-semibold italic
          text-3xl sm:text-4xl flex items-center gap-2">
          OE Mart 🛒
        </h1>
        <p className="text-white font-serif italic font-light text-sm sm:text-base">
          More sales, unlimited shopping
        </p>
      </header>

      {/* ── PROFILE CARD ── */}
      <main className="bg-gray-700 rounded-2xl mt-6 mx-auto w-full max-w-md
        px-6 py-8 flex flex-col gap-5
        hover:shadow-[0_0_20px_#f59e0b] shadow-lg transition-all duration-300">

        {/* Greeting */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-16 h-16 rounded-full bg-amber-400 flex items-center
            justify-center text-white font-bold font-serif text-2xl">
            {email.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-white font-bold font-serif italic
            text-lg sm:text-xl text-center mt-2">
            Welcome back,{" "}
            <span className="text-amber-400">{email}</span>
          </h2>
        </div>

        <hr className="border-gray-600" />

        {/* Balance */}
        <div className="bg-gray-800 rounded-2xl px-4 py-4 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <p className="text-white font-serif font-bold text-sm sm:text-base capitalize">
              Account Balance
            </p>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="cursor-pointer text-lg hover:scale-110 transition-transform"
            >
              {showBalance ? "👁️" : "🙈"}
            </button>
          </div>
          <p className="text-amber-400 font-serif font-extrabold
            text-2xl sm:text-3xl tracking-wide">
            {showBalance ? `₦${balance.toLocaleString()}` : "••••••••"}
          </p>
        </div>

        <hr className="border-gray-600" />

        {/* Deposit */}
        <div className="flex flex-col gap-3">
          <label className="text-white font-serif font-bold italic text-sm sm:text-base">
            Deposit Funds
          </label>
          <input
            type="number"
            onFocus={() => setPh("")}
            onBlur={() => setPh("Enter your deposit amount")}
            placeholder={ph}
            className="w-full h-11 bg-gray-600 rounded-2xl px-4
              text-white font-serif italic font-light text-sm
              placeholder:text-gray-400
              focus:outline-none focus:ring-2 focus:ring-amber-400
              transition-all duration-200"
            onChange={(e) => setDeposit(e.target.value)}
            value={deposit}
          />
          <button
            onClick={updateBalance}
            className="w-full h-11 rounded-2xl bg-amber-400 hover:bg-amber-500
              text-white font-extrabold font-serif italic text-lg
              hover:shadow-[0_0_20px_#f59e0b] shadow-lg
              transition-all duration-300 cursor-pointer"
          >
            Deposit 💰
          </button>
        </div>

      </main>

      {/* ── FOOTER ── */}
      <footer className="text-center text-gray-400 font-serif italic mt-8 text-sm">
        © {new Date().getFullYear()} OE Mart. All rights reserved.
      </footer>
    </div>
  );
}

export default Profile;