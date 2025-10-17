import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar({ onSwitch, children }) {
    console.log(children, onSwitch);
    return (
        <div className="layout">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>Coopérative Elghoussni </h2>
                    <p>Systéme de Gestion</p>
                </div>
                <div className="sidebar-menu">
                    <Link  to='/'  className ="link">Dashboard</Link>
                    <Link to='/orders' className ="link">Commande</Link>
                    <Link to='/products' className ="link">Products</Link>
                </div>
            </div>
            <div className="main">{children}</div>
        </div>
    );
}
export default Sidebar;