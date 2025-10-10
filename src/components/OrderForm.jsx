import { useState } from 'react'
import "../App.css";
import { OrderPage } from '../pages/orders';
export function OrderForm() {
    const [customerPhone, setCustomerPhone] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [product, setProduct] = useState("");
    const [quantity, setQuantity] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Commande enregistrée pour ${customerName} -${customerPhone}  ${product} (${quantity})`);
    };
    return (
        <div className="order-form">
            <h2>🧾 Nouvelle commande</h2>

            <form action={OrderForm} onSubmit={handleSubmit} >
                <div>
                    <label>Nom du client :</label>
                    <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Entrez le nom"
                    />
                </div>
                <div>
                    <label>Numero de telephone :</label>
                    <input
                        type="number"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Entrez le numero"
                        min="1"
                    />
                </div>

                <div>
                    <label>Produit :</label>
                    <input
                        type="text"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        placeholder="Nom du produit"
                    />
                </div>

                <div>
                    <label>Quantité :</label>
                    <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        min="1"
                    />
                </div>

                <button type="submit">Confirmer la commande</button>
            </form>
        </div>
    );
}



