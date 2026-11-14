import { Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import Home from "./page/Home";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Layout>
  );
}

export default App;
