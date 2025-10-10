import { products } from "../data/products"
function ProductSelector() {
    return (
        <>
            <div className="Product-Selctor" style={{ marginLeft: "350px" }}>
                <h2>Products List</h2>
                <div className="product-holder">
                    {products.map(product => (
                        <div className="product-card" key={product.id} >
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-description">{product.description}</p>
                            <p className="product-price"> price :{product.price}</p>
                            <input type="number" defaultValue={0} />
                        </div>
                    ))}
                </div>
            </div>


        </>
    )
}
export default ProductSelector;
