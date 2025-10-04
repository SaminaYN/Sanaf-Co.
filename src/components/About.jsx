import React, { useRef } from "react";
import { assets, hightlight_feature } from "../assets/assets";
import { useInView, easeOut, motion } from "framer-motion";

const About = () => {
  // const ref = useRef(null);
  // const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.section
      // ref={ref}
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.5, ease: easeOut }}
      viewport={{ once: true, amount: 0.2 }}
      className="flex flex-col sm:flex-row bg-[#1c1c1c]  text-white min-h-screen  py-4 sm:py-40 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-center gap-6 overflow-y-hidden"
    >
      {/* left side  */}
      <div className="rounded-xl">
        <img src={assets.about} alt="" />
      </div>
      {/* right side */}
      <div className="flex flex-col gap-3">
        <h2 className="heading text-xl sm:text-2xl font-bold tracking-wider">
          Crafted for Timeless Confidence
        </h2>
        <p className="text-gray-300 text-base tracking-wider">
          Each watch is designed with purpose — blending traditional
          craftsmanship and modern design. From the smooth curve of the bezel to
          the precision of the movement, every detail tells a story of mastery
          and style.
        </p>
        <div className="flex flex-col gap-2">
          <h3 className="font-medium text-lg border-b-2 border-yellow-400">
            Highlight Features:
          </h3>
          <ul className="flex flex-col gap-2">
            {hightlight_feature.map((feature, index) => (
              <li className="flex gap-2 leading-relaxed" key={index}>
                <span>{feature.icon}</span>
                {feature.des}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
