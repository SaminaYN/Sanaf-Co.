// HeroAboutScroll.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero from "./Hero";
import About from "./About";

const HeroAboutScroll = ({navHeight}) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <div ref={containerRef} className="relative h-[200vh] overflow-hidden">
      <section
        style={{ height: `calc(100vh - ${navHeight}px)` }}
        className="fixed top-0 left-0 w-full  overflow-hidden"
      >
        <Hero />
      </section>

      <motion.section
        style={{ y }}
        className="fixed top-0 left-0 w-full h-screen"
      >
        <About />
      </motion.section>
    </div>
  );
};

export default HeroAboutScroll;
