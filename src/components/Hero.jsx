// import React from "react";
// import { assets } from "../assets/assets";
// import { easeOut, motion } from "framer-motion";
// import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

// export const socialMedia = [
//   {
//     icon: <FaFacebook />, // self-closing tag
//     link: "https://www.facebook.com",
//   },
//   {
//     icon: <FaLinkedin />,
//     link: "https://www.linkedin.com",
//   },
//   {
//     icon: <FaTwitter />,
//     link: "https://www.twitter.com",
//   },
// ];
// const Hero = ({ navHeight }) => {
//   return (
//     <section
//       style={{ height: `calc(100vh - ${navHeight}px)` }}
//       className="hero w-full flex flex-col justify-between px-4 sm:px-12 lg:px-24 xl:px-40 py-4 "
//     >
//       <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-center justify-center overflow-hidden">
//         {/* left side */}
//         <motion.div
//           initial={{ y: 200, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 1.5, ease: easeOut }}
//           className="flex flex-1 flex-col gap-2"
//         >
//           <h1 className="text-2xl sm:text-4xl font-bold tracking-wider leading-12">
//             Redefine Time. Define{" "}
//             <span className="bg-clip-text bg-yellow-400 text-transparent">
//               Yourself.
//             </span>
//           </h1>
//           <p className="secondary-color text-base tracking-wider">
//             Discover the perfect balance between precision, elegance, and
//             innovation. Crafted for those who don’t just follow time — they lead
//             it.
//           </p>
//           <div className="flex flex-row gap-4 w-full mt-2">
//             <button className="bg-[#b8860b] py-2 px-4 rounded-lg hover:scale-105 hover:shadow-2xl hover:shadow-black transition-transform">
//               Shop Now
//             </button>
//             <button className="border border-[#b8860b] py-2 px-4 rounded-lg hover:scale-105 hover:shadow-2xl hover:shadow-black transition-transform">
//               Explore Collection
//             </button>
//           </div>
//         </motion.div>

//         {/* right side */}
//         <motion.div
//           initial={{ x: 200, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1.5, ease: easeOut }}
//           className="flex-2"
//         >
//           <img
//             src={assets.abooutAnouther}
//             alt=""
//             className="w-52 sm:w-xl h-auto drop-shadow-2xl drop-shadow-black sm:mt-32 z-20"
//           />
//         </motion.div>
//       </div>

//       {/* bottom  */}
//       <div className="py-4 overflow-y-hidden flex w-full">
//         <div className="flex gap-4">
//           {socialMedia.map((items, index) => (
//             <a href={items.link} id={index}>
//               {items.icon}
//             </a>
//           ))}
//         </div>
//         <div className="flex">
//           <hr className="w-1/2 text-yellow-400" />
//           <button>Explore</button>
//           <hr className="w-1/2 text-yellow-400" />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// import React from "react";
// import { assets } from "../assets/assets";
// import { motion } from "framer-motion";
// import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

// export const socialMedia = [
//   {
//     icon: <FaFacebook />,
//     link: "https://www.facebook.com",
//     ariaLabel: "Visit Our Facebook Profile.",
//   },
//   {
//     icon: <FaLinkedin />,
//     link: "https://www.linkedin.com",
//     ariaLabel: "Visit Our LinkedIn Profile.",
//   },
//   {
//     icon: <FaTwitter />,
//     link: "https://www.twitter.com",
//     ariaLabel: "Visit Our Twitter Profile.",
//   },
// ];

// const Hero = ({ navHeight }) => {
//   return (
//     <section
//       id="home"
//       style={{ height: `calc(100vh - ${navHeight}px)` }}
//       className="hero w-full flex flex-col justify-between px-4 sm:px-12 lg:px-24 xl:px-40 box-border"
//     >
//       {/* Top content: Left text + Right image */}
//       <div className="flex flex-col sm:flex-row gap-6 items-center justify-center flex-1 overflow-hidden">
//         {/* Left side */}
//         <motion.div
//           initial={{ y: 100, opacity: 0 }} // smaller offset for faster FCP
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//           className="flex flex-1 flex-col gap-4"
//         >
//           <h1 className="text-2xl sm:text-4xl font-bold tracking-wider leading-tight">
//             Redefine Time. Define{" "}
//             <span className="bg-clip-text bg-yellow-400 text-transparent">
//               Yourself.
//             </span>
//           </h1>

//           <p className="text-gray-300 light:text-[#333333] text-base tracking-wider">
//             Discover the perfect balance between precision, elegance, and
//             innovation. Crafted for those who don’t just follow time — they lead
//             it.
//           </p>

//           <div className="flex gap-4 overflow-y-hidden">
//             <a
//               href="#feature"
//               className="bg-yellow-400 py-2 px-4 rounded-lg hover:scale-105 hover:shadow-2xl hover:shadow-black transition-transform"
//             >
//               Shop Now
//             </a>
//             <a
//               href="#feature"
//               className="hidden sm:inline-block border border-[#b8860b] py-2 px-4 rounded-lg hover:scale-105 hover:shadow-2xl hover:shadow-black transition-transform"
//             >
//               Explore Collection
//             </a>
//           </div>
//         </motion.div>

//         {/* Right side */}
//         <motion.div
//           initial={{ x: 150, opacity: 0 }} // smaller offset for faster paint
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//           className="flex-[2] flex justify-center"
//         >
//           <img
//             src={assets.abooutAnouther} // compressed WebP/AVIF recommended
//             alt="Hero"
//             width={600} // intrinsic width for CLS
//             height={600} // intrinsic height for CLS
//             className="w-52 sm:w-[32rem] h-auto drop-shadow-2xl drop-shadow-black sm:mt-12"
//             loading="eager" // critical above-the-fold image
//             fetchpriority="high" // hint browser to prioritize
//           />
//         </motion.div>
//       </div>

//       {/* Bottom section: Icons + horizontal line + button */}
//       <div className="flex items-center gap-4 mt-4">
//         {/* Social Icons */}
//         <div className="flex gap-4 text-xl">
//           {socialMedia.map((item, index) => (
//             <a
//               aria-label={item.ariaLabel}
//               key={index}
//               href={item.link}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="hover:text-yellow-400 transition-colors"
//             >
//               {item.icon}
//             </a>
//           ))}
//         </div>

//         {/* Horizontal line before button */}
//         <div className="flex-1 border-t-2 border-yellow-400"></div>

//         {/* Explore Button */}
//         <a
//           href="#feature"
//           className="px-4 py-2 hover:bg-yellow-400 hover:rounded-lg hover:text-black transition-colors cursor-pointer"
//         >
//           Explore
//         </a>

//         {/* Horizontal line after button */}
//         <div className="flex-1 border-t-2 border-yellow-400"></div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import React from "react";
import { assets } from "../assets/assets";
import { easeOut, motion } from "framer-motion";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

// Social links with aria-labels for accessibility
export const socialMedia = [
  {
    icon: <FaFacebook />,
    link: "https://www.facebook.com",
    ariaLabel: "Visit our Facebook page",
  },
  {
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com",
    ariaLabel: "Visit our LinkedIn profile",
  },
  {
    icon: <FaTwitter />,
    link: "https://www.twitter.com",
    ariaLabel: "Visit our Twitter profile",
  },
];

const Hero = ({ navHeight }) => {
  return (
    <section
      id="home"
      style={{ height: `calc(100vh - ${navHeight}px)` }}
      className="hero w-full flex flex-col justify-between px-4 sm:px-12 lg:px-24 xl:px-40 box-border"
    >
      {/* Top content: Left text + Right image */}
      <div className="flex flex-col sm:flex-row gap-6 items-center justify-center flex-1 overflow-hidden">
        {/* Left text */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="flex flex-1 flex-col gap-4"
        >
          <h1 className="text-2xl sm:text-4xl font-bold tracking-wider leading-tight">
            Redefine Time. Define{" "}
            <span className="bg-clip-text bg-yellow-400 text-transparent">
              Yourself.
            </span>
          </h1>
          <p className="text-gray-300 light:text-[#333333] text-base tracking-wider">
            Discover the perfect balance between precision, elegance, and
            innovation. Crafted for those who don’t just follow time — they lead
            it.
          </p>

          <div className="flex gap-4 overflow-y-hidden">
            <a
              href="#feature"
              className="bg-yellow-400 py-2 px-4 rounded-lg hover:scale-105 hover:shadow-2xl hover:shadow-black transition-transform"
            >
              Shop Now
            </a>
            <a
              href="#feature"
              className="hidden sm:inline-block border border-[#b8860b] py-2 px-4 rounded-lg hover:scale-105 hover:shadow-2xl hover:shadow-black transition-transform"
            >
              Explore Collection
            </a>
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="flex-[2] flex justify-center"
        >
          <img
            src={assets.abooutAnouther} // Use compressed WebP/AVIF
            alt="Hero"
            width={600} // intrinsic width for CLS
            height={600} // intrinsic height for CLS
            className="w-52 sm:w-[32rem] h-auto drop-shadow-2xl drop-shadow-black sm:mt-12"
            loading="eager" // important for above-the-fold content
            fetchPriority="high" // tells browser to prioritize fetch
          />
        </motion.div>
      </div>

      {/* Bottom section: Icons + horizontal line + button */}
      <div className="flex items-center gap-4 mt-4">
        {/* Social icons */}
        <div className="flex gap-4 text-xl">
          {socialMedia.map((item, index) => (
            <a
              key={index}
              href={item.link}
              aria-label={item.ariaLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-400 transition-colors"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Horizontal lines + Explore button */}
        <div className="flex-1 border-t-2 border-yellow-400"></div>
        <a
          href="#feature"
          className="px-4 py-2 hover:bg-yellow-400 hover:rounded-lg hover:text-black transition-colors cursor-pointer"
        >
          Explore
        </a>
        <div className="flex-1 border-t-2 border-yellow-400"></div>
      </div>
    </section>
  );
};

export default Hero;
