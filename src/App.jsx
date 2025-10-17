import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Sidebar from "./components/Sidebar";
import OrderPage from "./pages/orders";
import { OverviewPage } from "./pages/overview";
import { ProductsPage } from "./pages/products";

function App() {


  return (
    <Router>
      <div className="App">
        <Sidebar />
        <div className="content">
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/orders" element={<OrderPage />} />
            <Route path="/products" element={<ProductsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
