import React from "react";
import { motion } from "framer-motion";

const CallToAction = () => {
  const containervariant = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      staggerChildren: 0.2,
    },
  };

  const childVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { ease: "easeInOut", duration: 0.6 },
    },
  };
  return (
    <section
      id="order"
      className="flex flex-col bg-[#0a1424] light:bg-[#f0ece8] text-white light:text-[var(--primary-color)] max-h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-center gap-6 overflow-hidden"
    >
      <motion.div
        variants={containervariant}
        initial="hidden"
        whileInView="visible"
        className="flex flex-col gap-2 items-center justify-center py-8"
      >
        <motion.h2
          variants={childVariant}
          className="heading font-bold text-xl sm:text-2xl tracking-wider"
        >
          Own the Moment. Start Your Story.
        </motion.h2>
        <motion.span
          variants={childVariant}
          className="bg-yellow-400/50 mt-2 w-1/2 h-1"
        ></motion.span>
        <span></span>

        <motion.p
          variants={childVariant}
          className="text-gray-300 light:text-[var(--secondary-color)] text-base tracking-wider text-center"
        >
          From boardrooms to adventures, our watches adapt to your rhythm.
          Minimalist. Reliable. Iconic. Wherever life takes you, you’re in sync
          with time — and style.
        </motion.p>
        <motion.button className="py-2 px-4 bg-yellow-600 text-white font-bold text-lg rounded-lg tracking-wide mt-4 cursor-pointer hover:scale-105 hover:shadow-xl hover:shadow-gray-800">
          Find Your Perfect Match
        </motion.button>
        {/* <button> Learn More</button> */}
      </motion.div>
    </section>
  );
};

export default CallToAction;
