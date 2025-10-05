import React from "react";
import { assets } from "../assets/assets";
assets;
import { motion } from "framer-motion";

const Footer = ({ theme, setTheme }) => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="flex flex-col sm:flex-row bg-[#161b1d] text-white max-h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-between gap-8 overflow-hidden"
    >
      <img
        src={theme === "dark" ? assets.logo : assets.logo_dark}
        alt="Sanaf"
        className="transition-all duration-300 w-20 sm:w-32
        h-auto"
      />
      <nav className="flex flex-row gap-6 font-medium text-white">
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
      <div>
        Contact:{" "}
        <a
          href="#"
          target="_blank"
          className="hover:text-yellow-400 cursor-pointer"
        >
          sanaf@gmail.com
        </a>
      </div>
    </motion.footer>
  );
};

export default Footer;
