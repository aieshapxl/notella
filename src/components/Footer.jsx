import React from "react";
import { Heart, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[#f0e5e9] bg-white/50 px-8 py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-[#d9b8e8]" />

          <p className="text-sm font-semibold tracking-tight text-[#51434e]">
            notella<span className="text-[#e99ab5]">.</span>
          </p>

          <span className="text-xs text-[#c6b6c2]">
            — your little happy place
          </span>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-[#a993a0]">
          made with{" "}
          <Heart size={12} className="fill-[#e99ab5] text-[#e99ab5]" />
          and a little imagination.
        </p>

        <p className="text-xs text-[#b69eaa]">
          © {new Date().getFullYear()} notella. all rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
