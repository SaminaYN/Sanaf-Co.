// import React, { useRef } from "react";
// import { assets, hightlight_feature } from "../assets/assets";
// import { useInView, easeOut, motion, easeInOut } from "framer-motion";

// const About = () => {
//   // const ref = useRef(null);
//   // const isInView = useInView(ref, { once: true, margin: "-100px" });
//   return (
//     <section id="about" className="overflow-hidden">
//       <motion.div
//         initial={{ opacity: 0, y: 100 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         viewport={{ once: true }}
//         className="flex flex-col md:flex-row bg-[#1c1c1c] light:bg-[#f0ece8] text-white  light:text-[#101010] min-h-[auto] md:min-h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-center gap-6 overflow-hidden"
//       >
//         {/* left side  */}
//         <div className="rounded-xl">
//           <img src={assets.about} alt="" />
//         </div>
//         {/* right side */}
//         <div className="flex flex-col gap-3">
//           <h2 className="heading text-xl sm:text-2xl font-bold tracking-wider">
//             Crafted for Timeless Confidence
//           </h2>
//           <p className="text-gray-300 light:text-[var(--primary-color)] text-base tracking-wider">
//             Each watch is designed with purpose — blending traditional
//             craftsmanship and modern design. From the smooth curve of the bezel
//             to the precision of the movement, every detail tells a story of
//             mastery and style.
//           </p>
//           <div className="flex flex-col gap-2">
//             <h3 className="font-medium text-lg border-b-2 border-yellow-400">
//               Highlight Features:
//             </h3>
//             <ul className="flex flex-col gap-2">
//               {hightlight_feature.map((feature, index) => (
//                 <motion.li
//                   key={index}
//                   initial={{ opacity: 0, x: 20 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   transition={{
//                     duration: 0.4,
//                     delay: index * 0.1,
//                     ease: "easeOut",
//                   }}
//                   viewport={{ once: true, amount: 0.5 }}
//                   className="flex gap-2 leading-relaxed"
//                 >
//                   <span>{feature.icon}</span>
//                   {feature.des}
//                 </motion.li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default About;

// ****************************************
// After improving performance
// ********************************************
import React from "react";
import { assets, hightlight_feature } from "../assets/assets";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }} // smaller offset for faster paint
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row bg-[#1c1c1c] light:bg-[#f0ece8] text-white light:text-[#101010] min-h-[auto] md:min-h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-center gap-6 overflow-hidden"
      >
        {/* Left side - image */}
        <div className="rounded-xl flex-shrink-0">
          <img
            src={assets.about}
            alt="About Watch"
            width={500}
            height={500}
            className="rounded-xl max-w-full h-auto"
            loading="lazy"
          />
        </div>

        {/* Right side - text */}
        <div className="flex flex-col gap-3">
          <h2 className="heading text-xl sm:text-2xl font-bold tracking-wider">
            Crafted for Timeless Confidence
          </h2>
          <p className="text-gray-300 light:text-[#101010] text-base tracking-wider">
            Each watch is designed with purpose — blending traditional
            craftsmanship and modern design. From the smooth curve of the bezel
            to the precision of the movement, every detail tells a story of
            mastery and style.
          </p>

          {/* Highlight Features */}
          <div className="flex flex-col gap-2">
            <h3 className="font-medium text-lg border-b-2 border-yellow-400">
              Highlight Features:
            </h3>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } },
              }}
              className="flex flex-col gap-2"
            >
              {hightlight_feature.map((feature, index) => (
                <motion.li
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="flex gap-2 leading-relaxed"
                >
                  <span>{feature.icon}</span>
                  {feature.des}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
