import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import OrderPage from "./pages/orders";
import { OverviewPage } from "./pages/overview";
import { ProductsPage } from "./pages/products";

function App() {
  const [activePage, setActivePage] = useState("overview");
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => {
    setOrders([...orders, order]);
    setActivePage("orders");
  };

  const renderPage = () => {
    if (activePage === "orders") return <OrderPage orders={orders} />;
    if (activePage === "products") return <ProductsPage />;
    if (activePage === "overview") return <OverviewPage addOrder={addOrder} />;
    return <OverviewPage addOrder={addOrder} />;
  };

  return (
    <div className="App">
      <Sidebar onSwitch={setActivePage}>
        <div className="content">{renderPage()}</div>
      </Sidebar>
    </div>
  );
}
export default App;
