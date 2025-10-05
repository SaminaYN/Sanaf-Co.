// import React from "react";
// import { assets } from "../assets/assets";
// assets;
// import { motion } from "framer-motion";

// const Footer = ({ theme, setTheme }) => {
//   return (
//     <motion.footer
//       initial={{ opacity: 0, y: -20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1.2, ease: "easeOut" }}
//       className="flex flex-col sm:flex-row bg-[#161b1d] light:bg-[#e0e4ec] text-white light:text-[var(--primary-color)] max-h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-between gap-8 overflow-hidden"
//     >
//       <img
//         src={theme === "dark" ? assets.logo : assets.logo_dark}
//         alt="Sanaf"
//         className="transition-all duration-300 w-20 sm:w-32
//         h-auto"
//       />
//       <nav className="flex flex-row gap-6 font-medium text-white light:text-[var(--primary-color))]">
//         {["Home", "About", "Feature", "Order"].map((item) => (
//           <a
//             key={item}
//             href={`#${item.toLowerCase()}`}
//             className="border-b-2 border-transparent hover:text-yellow-400 hover:border-yellow-400 transition-all duration-200"
//           >
//             {item}
//           </a>
//         ))}
//       </nav>
//       <div>
//         Contact:{" "}
//         <a
//           href="#"
//           target="_blank"
//           className="border-b-2 border-yellow-400 hover:border-0 hover:text-yellow-400 cursor-pointer"
//         >
//           sanaf@gmail.com
//         </a>
//       </div>
//     </motion.footer>
//   );
// };

// export default Footer;

import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const Footer = ({ theme }) => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      className="flex flex-col sm:flex-row bg-[#161b1d] light:bg-[#e0e4ec] text-white light:text-[#101010] max-h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-between gap-8 overflow-hidden"
    >
      {/* Logo */}
      <img
        src={theme === "dark" ? assets.logo : assets.logo_dark}
        alt="Sanaf"
        width={128}
        height={48}
        className="transition-all duration-300 w-20 sm:w-32 h-auto"
        loading="lazy"
      />

      {/* Navigation Links */}
      <nav className="flex flex-row gap-6 font-medium text-white light:text-[#101010]">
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

      {/* Contact */}
      <div>
        Contact:{" "}
        <a
          href="mailto:sanaf@gmail.com"
          className="border-b-2 border-yellow-400 hover:border-0 hover:text-yellow-400 cursor-pointer"
        >
          sanaf@gmail.com
        </a>
      </div>
    </motion.footer>
  );
};

export default Footer;
