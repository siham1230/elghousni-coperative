import React from 'react'
import "../App.css";
import { useStoreProduct } from '../store/store';
import { Trash } from 'lucide-react';

export default function OrderPage() {
    const { orders, removeOrders } = useStoreProduct()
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
                        <th>Action</th>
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
                            <td onClick={() => removeOrders(order.id)}>
                                <div className='deleted'><Trash /></div>
                            </td>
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