// import React, { useState } from "react";
// import { assets } from "../assets/assets";
// import { motion } from "framer-motion";

// const Features = () => {
//   const [centerImage, setCenterImage] = useState(assets.three);

//   // Parent variant for headings
//   const headingContainer = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.3 },
//     },
//   };

//   // Variants for heading children
//   const headingChild = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: "easeOut" },
//     },
//   };

//   // Parent variant for grid images
//   const gridContainer = {
//     hidden: {},
//     visible: { transition: { staggerChildren: 0.2 } },
//   };

//   // Variants for small grid images
//   const gridChild = {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.5, ease: "easeOut" },
//     },
//   };

//   // Variant for center image (scales up smoothly on change)
//   const centerVariant = {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.6, ease: "easeOut" },
//     },
//   };

//   return (
//     <section
//       id="feature"
//       className="feature  min-h-screen w-full py-4 px-4 sm:px-12 lg:px-24 xl:px-40 flex flex-col justify-center items-center"
//     >
//       {/* Heading Section */}
//       <motion.div
//         variants={headingContainer}
//         initial="hidden"
//         whileInView="visible"
//         className="flex flex-col items-center gap-4 py-12"
//       >
//         <motion.h2
//           variants={headingChild}
//           className="heading text-xl sm:text-2xl font-bold tracking-wider text-white light:text-[var(--primary-color)]"
//         >
//           The New Era of Minimal Luxury
//         </motion.h2>
//         <motion.p
//           variants={headingChild}
//           className="text-center leading-relaxed text-base font-normal max-w-2xl light:text-[var(--secondary-color)]"
//         >
//           Our latest collection, SANAF, is inspired by the elegance of
//           simplicity. Polished metal, subtle glow, and soft leather straps —
//           built for those who make every second count.
//         </motion.p>
//         <motion.div
//           variants={headingChild}
//           className="flex gap-2 items-center mt-4"
//         >
//           <hr className="border-yellow-400 w-32" />
//           <button className="text-white light:text-[var(--primary-color)] font-semibold cursor-pointer">
//             View the Collection
//           </button>
//           <hr className="border-yellow-400 w-32" />
//         </motion.div>
//       </motion.div>

//       {/* Magazine-style Grid */}
//       {/* Magazine-style Grid */}
//       <motion.div
//         variants={gridContainer}
//         initial="hidden"
//         whileInView="visible"
//         className="
//     grid
//     grid-cols-1               /* 1 column on mobile */
//     sm:grid-cols-2            /* 2 columns on small screens */
//     md:grid-cols-4            /* 4 columns on desktop */
//     gap-4
//     mt-8 w-full mb-8
//   "
//       >
//         {/* Small Images */}
//         <motion.img
//           variants={gridChild}
//           src={assets.one}
//           alt=""
//           className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
//           onClick={() => setCenterImage(assets.one)}
//         />

//         <motion.img
//           variants={gridChild}
//           src={assets.two}
//           alt=""
//           className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
//           onClick={() => setCenterImage(assets.two)}
//         />

//         {/* Center Large Image */}
//         <motion.img
//           key={centerImage}
//           variants={centerVariant}
//           initial="hidden"
//           animate="visible"
//           src={centerImage}
//           alt=""
//           className="
//       w-full object-cover rounded-lg cursor-pointer
//       md:row-span-2 sm:col-span-2
//       h-64 sm:h-72 md:h-[400px]
//     "
//         />

//         <motion.img
//           variants={gridChild}
//           src={assets.four}
//           alt=""
//           className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
//           onClick={() => setCenterImage(assets.four)}
//         />

//         <motion.img
//           variants={gridChild}
//           src={assets.five}
//           alt=""
//           className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
//           onClick={() => setCenterImage(assets.five)}
//         />
//       </motion.div>
//     </section>
//   );
// };

// export default Features;

//********************************************* */
// After imporving performance
//******************************************** */
import React, { useState } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const Features = () => {
  const [centerImage, setCenterImage] = useState(assets.three);

  const headingContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const headingChild = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const gridContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  const gridChild = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const centerVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="feature"
      className="feature min-h-screen w-full py-4 px-4 sm:px-12 lg:px-24 xl:px-40 flex flex-col justify-center items-center"
    >
      {/* Heading Section */}
      <motion.div
        variants={headingContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col items-center gap-4 py-12"
      >
        <motion.h2
          variants={headingChild}
          className="heading text-xl sm:text-2xl font-bold tracking-wider text-white light:text-[#101010]"
        >
          The New Era of Minimal Luxury
        </motion.h2>
        <motion.p
          variants={headingChild}
          className="text-center leading-relaxed text-base font-normal max-w-2xl light:text-[#333333]"
        >
          Our latest collection, SANAF, is inspired by the elegance of
          simplicity. Polished metal, subtle glow, and soft leather straps —
          built for those who make every second count.
        </motion.p>
        <motion.div
          variants={headingChild}
          className="flex gap-2 items-center mt-4"
        >
          <hr className="border-yellow-400 w-32" />
          <button className="text-white light:text-[#101010] font-semibold cursor-pointer">
            View the Collection
          </button>
          <hr className="border-yellow-400 w-32" />
        </motion.div>
      </motion.div>

      {/* Magazine-style Grid */}
      <motion.div
        variants={gridContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8 w-full mb-8"
      >
        <motion.img
          variants={gridChild}
          src={assets.one}
          alt="Feature 1"
          width={400}
          height={400}
          className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.one)}
          loading="lazy"
        />

        <motion.img
          variants={gridChild}
          src={assets.two}
          alt="Feature 2"
          width={400}
          height={400}
          className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.two)}
          loading="lazy"
        />

        {/* Center Large Image */}
        <motion.img
          key={centerImage}
          variants={centerVariant}
          initial="hidden"
          animate="visible"
          src={centerImage}
          alt="Center Feature"
          width={600}
          height={600}
          className="w-full object-cover rounded-lg cursor-pointer md:row-span-2 sm:col-span-2 h-64 sm:h-72 md:h-[400px]"
        />

        <motion.img
          variants={gridChild}
          src={assets.four}
          alt="Feature 4"
          width={400}
          height={400}
          className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.four)}
          loading="lazy"
        />

        <motion.img
          variants={gridChild}
          src={assets.five}
          alt="Feature 5"
          width={400}
          height={400}
          className="w-full h-48 sm:h-56 md:h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.five)}
          loading="lazy"
        />
      </motion.div>
    </section>
  );
};

export default Features;
