import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import CraftSection from "./components/CraftSection";
import CallToAction from "./components/CallToAction";
const App = () => {
  const [theme, setTheme] = useState("dark");
  const [navHeight, setNavHeight] = useState(0);
  return (
    <section className="light:bg-gray-300/50 w-full relative ">
      <Navbar theme={theme} setTheme={setTheme} setNavHeight={setNavHeight} />
      <main>
        <Hero navHeight={navHeight} />
        <About />
        <Features />
        <CallToAction />
        <CraftSection />
      </main>
    </section>
  );
};

export default App;
