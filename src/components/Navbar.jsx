import React, { useState, useEffect, useRef } from "react";
import { assets } from "../assets/assets.js";

const Navbar = ({ theme, setNavHeight }) => {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  useEffect(() => {
    if (navRef.current) {
      setNavHeight(navRef.current.offsetHeight); // ✅ correct property name
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 10); // add scroll effect after 10px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-12 lg:px-24 xl:px-40 transition-all duration-300 ease-in-out backdrop-blur-lg 
        ${
          scrolled
            ? "bg-[#0a1424]/90 border-b-2 border-gray-600 shadow-lg py-2"
            : "bg-[#0a1424]/50 py-4"
        }
      `}
    >
      {/* Logo */}
      <img
        src={theme === "dark" ? assets.logo : assets.logo_dark}
        alt="Sanaf"
        className={`transition-all duration-300 ${
          scrolled ? "w-16 sm:w-28" : "w-20 sm:w-32"
        } h-auto`}
      />

      {/* Navigation Links */}
      <nav className="flex gap-6 font-medium text-white">
        {["Home", "About", "Feature", "Order"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="border-b-2 border-transparent hover:text-yellow-400 hover:border-yellow-400 transition-all duration-200"
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
