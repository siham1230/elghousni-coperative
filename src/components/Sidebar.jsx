import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>Copérative Elghoussni </h2>
                <p>Systéme de Gestion</p>
            </div>
            <ul className="sidebar-menu">
                <li><Link to="/">Dashbord</Link></li>
                <li><Link to="/Commande">Commande</Link></li>
                <li><Link to="/produit">Produit</Link></li>

            </ul>

        </div>
    )
}
export default Sidebar;