import React from "react";
import { Search, UserRound, Sparkles, ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between rounded-full border border-[#f0e5e9] bg-white/80 px-8 py-3 shadow-[0_5px_25px_rgba(190,150,170,0.08)] backdrop-blur-xl">
      {/* logo */}
      <div className="flex items-center gap-3">
        <div className="relative flex h-11 w-11 rotate-[-5deg] items-center justify-center rounded-full bg-[#fce2eb]">
          <span className="text-[#c9a8e8]">
            <Sparkles size={17} />
          </span>
        </div>

        <h1 className="text-[28px] font-bold tracking-[-1.5px] text-[#51434e]">
          notella<span className="text-[#e99ab5]">.</span>
        </h1>
      </div>

      {/* search */}
      <div className="flex w-[36%] items-center gap-3 rounded-full border border-[#f0e2ec] bg-[#fffafc] px-5 py-3 transition-all focus-within:border-[#e8b4cb]">
        <Search size={18} className="shrink-0 text-[#c49dbb]" />

        <input
          type="text"
          placeholder="search your little notes..."
          className="w-full bg-transparent text-sm text-[#655461] outline-none placeholder:text-[#c6b6c2]"
        />

        <Sparkles size={16} className="shrink-0 text-[#e8b0c5]" />
      </div>

      {/* profile */}
      <button className="flex items-center gap-2.5 rounded-full border border-[#e4d8f5] bg-[#eee7fa] py-1.5 pl-2 pr-4 transition-all duration-300 hover:bg-[#e5d9f6]">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9c8f1] text-[#80669f]">
          <UserRound size={18} />
        </div>

        <span className="text-sm font-semibold text-[#77618f]">my space</span>

        <ChevronDown size={15} className="text-[#9c83b5]" />
      </button>
    </nav>
  );
};

export default Navbar;