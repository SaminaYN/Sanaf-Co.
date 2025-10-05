import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import CraftSection from "./components/CraftSection";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import HeroAboutScroll from "./components/HeroAboutScroll";
const App = () => {
  const [theme, setTheme] = useState("dark");
  const [navHeight, setNavHeight] = useState(0);
  return (
    <section className="light:bg-gray-300/50 w-full relative ">
      <Navbar theme={theme} setTheme={setTheme} setNavHeight={setNavHeight} />
      <main
        className="snap-y snap-mandatory 
      "
      >
        <section className="h-screen snap-start">
          <Hero navHeight={navHeight} />
        </section>

        <section className="h-screen snap-start">
          <About />
        </section>
        <Features />
        <CraftSection />
        <CallToAction />
      </main>
      <Footer theme={theme} setTheme={setTheme} />
    </section>
  );
};

export default App;
