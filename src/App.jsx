import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Commande from "./components/commande"
import Produit from "./components/produit"
import Dashbord from "./components/dashbord";
import Layout from "./components/layout.jsx/layout";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashbord />} />
          <Route path="/dashbord" element={<Dashbord />} />
          <Route path="/Commande" element={<Commande />} />
          <Route path="/Produit" element={<Produit />} />
        </Route>
      </Routes>
    </Router>
  );
}
export default App;