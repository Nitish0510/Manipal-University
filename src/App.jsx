import React from "react";

import Hero from "./Components/Hero";
import Features from "./Components/Features";
import LearningAssurance from "./Components/LearningAssurance";
import AboutUniversity from "./Components/AboutUniversity";
import Programs from "./Components/Programs";
import Journey from "./Components/Journey";
import WhyChoose from "./Components/WhyChoose";
import Rankings from "./Components/Rankings";
import Footer from "./Components/Footer";

import "./App.css";
import FAQ from "./Components/FAQ.JSX";

const App = () => {
  return (
    <div className="overflow-x-hidden bg-white">

      <Hero />

      <Features />

      <LearningAssurance />

      <AboutUniversity />

      <Programs />

      <Journey />

      <WhyChoose />

      <Rankings />
      <FAQ />

      <Footer />

    </div>
  );
};

export default App;