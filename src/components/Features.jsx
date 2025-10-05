import React, { useState } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const Features = () => {
  const [centerImage, setCenterImage] = useState(assets.three);

  // Parent variant for headings
  const headingContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  // Variants for heading children
  const headingChild = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Parent variant for grid images
  const gridContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  // Variants for small grid images
  const gridChild = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  // Variant for center image (scales up smoothly on change)
  const centerVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="feature" className="feature min-h-screen w-full py-4 px-4 sm:px-12 lg:px-24 xl:px-40 flex flex-col justify-center items-center">
      {/* Heading Section */}
      <motion.div
        variants={headingContainer}
        initial="hidden"
        whileInView="visible"
        className="flex flex-col items-center gap-4 py-12"
      >
        <motion.h2
          variants={headingChild}
          className="heading text-xl sm:text-2xl font-bold tracking-wider text-white"
        >
          The New Era of Minimal Luxury
        </motion.h2>
        <motion.p
          variants={headingChild}
          className="text-center leading-relaxed text-base font-normal max-w-2xl"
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
          <button className="text-white font-semibold cursor-pointer">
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
        className="grid sm:grid-cols-2 md:grid-cols-4 sm:grid-rows-2 gap-4 sm:mt-8 w-full mb-8"
      >
        <motion.img
          variants={gridChild}
          src={assets.one}
          alt=""
          className="w-full h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.one)}
        />
        <motion.img
          variants={gridChild}
          src={assets.two}
          alt=""
          className="w-full h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.two)}
        />
        <motion.img
          key={centerImage} // important to animate when image changes
          variants={centerVariant}
          initial="hidden"
          animate="visible"
          src={centerImage}
          alt=""
          className="w-full h-[400px] object-cover rounded-lg row-span-2 col-span-2 cursor-pointer"
        />
        <motion.img
          variants={gridChild}
          src={assets.four}
          alt=""
          className="w-full h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.four)}
        />
        <motion.img
          variants={gridChild}
          src={assets.five}
          alt=""
          className="w-full h-48 object-cover rounded-lg cursor-pointer"
          onClick={() => setCenterImage(assets.five)}
        />
      </motion.div>
    </section>
  );
};

export default Features;
