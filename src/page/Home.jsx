import React from "react";
import Hero from "../components/layout/Hero";
import Stats from "../components/layout/Stats";
import Services from "../components/layout/Services";
import WhyUs from "../components/layout/WhyUs";
import Portfolio from "../components/layout/Portfolio";
import Process from "../components/layout/Process";
import Testimonials from "../components/layout/Testimonials";
import Cta from "../components/layout/Cta";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Portfolio />
      <Process />
      <Testimonials />
      <Cta />
    </>
  );
}

export default Home;
