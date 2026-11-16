import React from "react";
import Hero from "../components/layout/Hero";
import Stats from "../components/layout/Stats";
import Services from "../components/layout/Services";
import WhyUs from "../components/layout/WhyUs";
import Portfolio from "../components/layout/Portfolio";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Portfolio />
    </>
  );
}

export default Home;
