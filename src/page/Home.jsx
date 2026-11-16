import React from "react";
import Hero from "../components/layout/Hero";
import Stats from "../components/layout/Stats";
import Services from "../components/layout/Services";
import WhyUs from "../components/layout/WhyUs";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
    </>
  );
}

export default Home;
