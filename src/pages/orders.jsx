import React from 'react'
import "../App.css";

export default function OrderPage({ orders }) {
    if (orders.length === 0) return <div>Aucune commande</div>;
    const total = orders.reduce(
        (acc, order) => acc + Number(order.price) * Number(order.quantity),
        0
    );
    return (
        <div className="order-page">
            <h2>📋 Liste des commandes</h2>
            <table className="orders-table">
                <thead>
                    <tr>
                        <th>Client</th>
                        <th>Téléphone</th>
                        <th>Produit</th>
                        <th>Prix (unité)</th>
                        <th>Quantité</th>
                        <th>Total (DH)</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order, index) => (
                        <tr key={index}>
                            <td>{order.client}</td>
                            <td>{order.phone}</td>
                            <td>{order.product}</td>
                            <td>{order.price}</td>
                            <td>{order.quantity}</td>
                            <td>{Number(order.price) * Number(order.quantity)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="total-section">
                <strong>Total général : </strong>
                <span>{total.toFixed(2)} DH</span>
            </div>
        </div>
    );
} 