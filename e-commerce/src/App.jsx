import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Banner from "./Banner";
import ProductSection from "./ProductSection";
import ProductPage from "./ProductPage";
import GetProducts from "./GetProducts";

function Home() {
  return (
    <div>
      <Header />
      <Banner />
      <GetProducts />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:id" element={<ProductPage />} />
      </Routes>
    </Router>
  );
}

export default App;