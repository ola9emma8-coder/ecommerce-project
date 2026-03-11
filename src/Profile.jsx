import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
function Profile() {
const location = useLocation();
const email = location.state?.email || "Unknown User";
  useEffect(() => {
    document.title = "Profile | Mart";
  }, []);

  // 👁 Show/hide balance
  const [showBalance, setShowBalance] = useState(true);

  // 💵 Real numeric balance
  const [balance, setBalance] = useState(10000000);

  // Deposit input
  const [deposit, setDeposit] = useState("");
  const [ph, setPh] = useState("Enter your deposit amount");

  const toggleBalance = () => {
    setShowBalance(!showBalance);
  };

  const updateBalance = () => {
    if (deposit === "") {
      alert("Please kindly input an amount");
      return;
    }

    const dep = Number(deposit);

    setBalance(Number(balance) + dep);
    setDeposit("");
  };

  return (
    <div>
      <header className="border-0 w-full h-20 bg-gray-700 rounded-2xl">
        <h1 className="text-amber-400 lg:ml-140 md:ml-80 xl:ml-140 font-serif capitalize font-semibold text-4xl flex items-center gap-1">
          OE Mart
        </h1>
        <p className="text-center text-white font-serif italic capitalize font-light text-lg">
          more sales, unlimited shopping
        </p>
      </header>

      <main className="border-0 mt-5 rounded-2xl bg-gray-700 w-[500px] h-[300px] block m-auto">
        <h2 className="text-center ml-5 text-white font-bold font-serif text-3xl">
          Hi ,{email}
        </h2>

        <p className="text-center ml-40 mt-5 text-white font-serif capitalize font-bold text-xl flex items-center gap-1">
          Account Balance{" "}
          <button className="cursor-pointer" onClick={toggleBalance}>
            {showBalance ? "👁️" : "🙈"}
          </button>
        </p>

        <p className="text-center text-white font-serif font-bold text-xl">
          {showBalance ? "₦" + balance.toLocaleString() : "******"}
        </p>

        <input
          type="number"
          onFocus={() => setPh("")}
          onBlur={() => setPh("Enter your deposit amount")}
          placeholder={ph}
          className="w-full block m-auto h-10 text-sm border-0 bg-gray-600 rounded-2xl text-center placeholder:text-white font-extralight font-serif capitalize"
          onChange={(e) => setDeposit(e.target.value)}
          value={deposit}
        />

        <button
          onClick={updateBalance}
          className="text-center mt-5 block m-auto text-white rounded-2xl bg-amber-400 font-extrabold font-serif w-[80%] h-10 hover:bg-amber-600 cursor-pointer"
        >
          Deposit
        </button>
      </main>
    </div>
  );
}

export default Profile;