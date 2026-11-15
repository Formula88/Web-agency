import { useEffect } from "react";
import { Route, Routes } from "react-router";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Layout from "./components/layout/Layout";
import Home from "./page/Home";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Layout>
  );
}

export default App;
