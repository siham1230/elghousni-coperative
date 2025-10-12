import { useState } from "react";
import "../App.css";
import { products } from "../data/products";

export function OrderForm({ addOrder }) {
    const [price, setPrice] = useState("");
    const [form, setForm] = useState({
        client: "",
        phone: "",
        product: "",
        price: "",
        quantity: 1,
    });

    const handleChangeForm = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const onChangePrice = (e) => {
        const selectedId = Number(e.target.value);
        const selectProduit = products?.find((p) => p?.id === selectedId);
        console.log(selectProduit);
        if (selectProduit) {
            setPrice(selectProduit.price);
            setForm({
                ...form,
                product: selectProduit.name,
                price: selectProduit.price,
            });
        } else {
            setForm({
                ...form,
                product: "",
                price: "",
            });
            setPrice("");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(form);
        addOrder(form);
        setForm({ client: "", phone: "", product: "", price: "", quantity: 1 });
        setPrice("");
    };
    // ${product}
    return (
        <div className="order-form">
            <h2>🧾 Nouvelle commande</h2>

            <form action={OrderForm} onSubmit={handleSubmit}>
                <div>
                    <label>Nom du client :</label>
                    <input
                        type="text"
                        name="client"
                        value={form.client}
                        // onChange={(e) => setCustomerName(e.target.value)}
                        onChange={handleChangeForm}
                        placeholder="Entrez le nom"
                    />
                </div>
                <div>
                    <label>Numero de telephone :</label>
                    <input
                        type="text"
                        name="phone"
                        value={form.phone}
                        onChange={handleChangeForm}
                        placeholder="Entrez le numero"
                    />
                </div>

                <div>
                    <label>Produit:</label>
                    <select onChange={onChangePrice} defaultValue="">
                        <option value="" disabled>
                            --select un produit--
                        </option>
                        {products.map((prod) => (
                            <option key={prod?.id} value={prod?.id}>
                                {" "}
                                {prod?.name}{" "}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    {price && (
                        <span>
                            💰 <strong>Price:</strong> {price} $
                        </span>
                    )}
                </div>
                <div>
                    <label>Quantité :</label>
                    <input
                        type="number"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChangeForm}
                        min="1"
                    />
                </div>

                <button type="submit" style={{ marginTop: 10 }}>
                    Confirmer la commande
                </button>
            </form>
        </div>
    );
}