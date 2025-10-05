import React, { useRef } from "react";
import { assets, hightlight_feature } from "../assets/assets";
import { useInView, easeOut, motion, easeInOut } from "framer-motion";

const About = () => {
  // const ref = useRef(null);
  // const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="about" className="overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row bg-[#1c1c1c] text-white min-h-screen py-8 px-4 sm:px-12 lg:px-24 xl:px-40 items-center justify-center gap-6 overflow-hidden"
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
            craftsmanship and modern design. From the smooth curve of the bezel
            to the precision of the movement, every detail tells a story of
            mastery and style.
          </p>
          <div className="flex flex-col gap-2">
            <h3 className="font-medium text-lg border-b-2 border-yellow-400">
              Highlight Features:
            </h3>
            <ul className="flex flex-col gap-2">
              {hightlight_feature.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true, amount: 0.5 }}
                  className="flex gap-2 leading-relaxed"
                >
                  <span>{feature.icon}</span>
                  {feature.des}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
