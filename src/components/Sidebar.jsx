import React from "react";
import "./Sidebar.css";

function Sidebar({ onSwitch, children }) {
    console.log(children, onSwitch);
    return (
        <div className="layout">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>Copérative Elghoussni </h2>
                    <p>Systéme de Gestion</p>
                </div>
                <div className="sidebar-menu">
                    <button onClick={() => onSwitch("overview")}>Dashboard</button>
                    <button onClick={() => onSwitch("orders")}>Commande</button>
                    <button onClick={() => onSwitch("products")}>Produit</button>
                </div>
            </div>
            <div className="main">{children}</div>
        </div>
    );
}
export default Sidebar;