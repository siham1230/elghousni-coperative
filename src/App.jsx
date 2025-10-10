import React, { useState } from "react";
import './App.css';
import Produit from "./components/produit"
import Dashbord from "./components/dashbord";
import Sidebar from "./components/Sidebar";
import { OrderPage } from "./pages/orders";
import { ProductsPage } from "./pages/products";
import { OverviewPage } from "./pages/overview";
function renderPage(page) {

  if (page === "orders") {
    return <OrderPage />
  }
  else if (page === "products") {
    return <ProductsPage />
  }

  return <OverviewPage />
}

function App() {

  const [activePage, setActivePage] = useState("overview");


  return (
    <> <Sidebar onSwitch={setActivePage}>

      {renderPage(activePage)}
    </Sidebar>


    </>



  );
}
export default App;