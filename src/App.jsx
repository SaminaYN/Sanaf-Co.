// import React, { useState } from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Features from "./components/Features";
// import CraftSection from "./components/CraftSection";
// import CallToAction from "./components/CallToAction";
// import Footer from "./components/Footer";

// const App = () => {
//   const [theme, setTheme] = useState("dark");
//   const [navHeight, setNavHeight] = useState(0);
//   return (
//     <section className="light:bg-gray-300/50 w-full relative ">
//       <Navbar theme={theme} setTheme={setTheme} setNavHeight={setNavHeight} />
//       <main
//         className="snap-y snap-mandatory
//       "
//       >
//         <section className="h-screen snap-start">
//           <Hero navHeight={navHeight} />
//         </section>

//         <section className="h-screen snap-start">
//           <About />
//         </section>
//         <Features />
//         <CraftSection />
//         <CallToAction />
//       </main>
//       <Footer theme={theme} setTheme={setTheme} />
//     </section>
//   );
// };

// export default App;

import React, { useState, Suspense } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

// Lazy-loaded sections
const About = React.lazy(() => import("./components/About"));
const Features = React.lazy(() => import("./components/Features"));
const CraftSection = React.lazy(() => import("./components/CraftSection"));
const CallToAction = React.lazy(() => import("./components/CallToAction"));

const App = () => {
  const [theme, setTheme] = useState("dark");
  const [navHeight, setNavHeight] = useState(0);

  return (
    <section
      className={`w-full relative ${theme === "light" ? "bg-gray-300/50" : ""}`}
    >
      <Navbar theme={theme} setTheme={setTheme} setNavHeight={setNavHeight} />

      <main className="snap-y snap-mandatory">
        {/* Hero section - critical, no lazy loading */}
        <section className="h-screen snap-start">
          <Hero navHeight={navHeight} />
        </section>
        <section className="h-screen snap-start">
          <About />
        </section>

        {/* Lazy-loaded sections */}
        <Suspense
          fallback={
            <div className="h-screen flex items-center justify-center">
              Loading...
            </div>
          }
        >
          <Features />
          <CraftSection />
          <CallToAction />

          {/* <section className="h-screen snap-start">
            <Features />
          </section>

          <section className="h-screen snap-start">
            <CraftSection />
          </section>

          <section className="h-screen snap-start">
            <CallToAction />
          </section> */}
        </Suspense>
      </main>

      <Footer theme={theme} setTheme={setTheme} />
    </section>
  );
};

export default App;
