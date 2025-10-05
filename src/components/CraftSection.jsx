// import React from "react";
// import { assets } from "../assets/assets";
// import { motion } from "framer-motion";

// const CraftSection = () => {
//   return (
//     <section className="flex flex-col sm:flex-row bg-[#161b1d] light:bg-[var(--hero-background-color)] text-white light:text-[var(--primary-color)] h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-center gap-8 overflow-hidden">
//       <motion.div
//         initial={{ opacity: 0, x: -100 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1.5, ease: "easeInOut" }}
//         className="rounded-xl backdrop-blur-2xl shadow-2xl shadow-black"
//       >
//         <img src={assets.feature} alt="" className="h-[500px] w-[600px]" />
//       </motion.div>
//       <motion.div
//         initial={{ opacity: 0, x: 100 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1.5, ease: "easeInOut" }}
//         className="flex flex-col gap-3 w-[700px]"
//       >
//         <h2 className="font-bold text-xl sm:text-2xl heading tracking-wider">
//           Engineered to Last. Designed to Impress.
//         </h2>

//         <p className="text-gray-300 light:text-[var(--secondary-color)] text-base tracking-wider">
//           We combine innovation with artistry — merging durable materials,
//           sapphire glass, and precision mechanics to ensure your watch stands
//           the test of time.
//         </p>
//         <h4 className="font-black tracking-wider text-yellow-400 light:text-yellow-600">
//           “A true statement of character — not just a watch, but a legacy on
//           your wrist.”
//         </h4>
//       </motion.div>
//     </section>
//   );
// };

// export default CraftSection;
//******************
// After improving
// ****************************** */
import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const CraftSection = () => {
  return (
    <section className="flex flex-col sm:flex-row bg-[#161b1d] light:bg-[#f5f5f5] text-white light:text-[#101010] h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-center gap-8 overflow-hidden">
      {/* Left Image */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="rounded-xl backdrop-blur-2xl shadow-2xl shadow-black"
      >
        <img
          src={assets.feature}
          alt="Craft Feature"
          width={600}
          height={500}
          className="w-[600px] h-[500px] object-cover rounded-xl"
          loading="lazy"
        />
      </motion.div>

      {/* Right Text */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut "}}
        className="flex flex-col gap-3 w-full sm:w-[700px]"
      >
        <h2 className="font-bold text-xl sm:text-2xl heading tracking-wider">
          Engineered to Last. Designed to Impress.
        </h2>

        <p className="text-gray-300 light:text-[#333333] text-base tracking-wider">
          We combine innovation with artistry — merging durable materials,
          sapphire glass, and precision mechanics to ensure your watch stands
          the test of time.
        </p>

        <h4 className="font-black tracking-wider text-yellow-400 light:text-yellow-600">
          “A true statement of character — not just a watch, but a legacy on
          your wrist.”
        </h4>
      </motion.div>
    </section>
  );
};

export default CraftSection;
