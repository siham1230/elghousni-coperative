import React from 'react'
import "../App.css";

export default function OrderPage({ orders }) {
    if (orders.length === 0) return <div>Aucune commande</div>;

    return (
     <div className="order-page">
      <h2>📋 Liste des commandes</h2>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Client</th>
            <th>Téléphone</th>
            <th>Produit</th>
            <th>Prix</th>
            <th>Quantité</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 