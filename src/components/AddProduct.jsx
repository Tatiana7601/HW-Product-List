import {useState} from "react";
import Cart from "./Cart.jsx";

const AddProduct = () => {
    const [newCart, setNewCart] = useState("");
    const [carts, setCarts] = useState([])

    const addProduct = () => {
        if (!newCart.trim()) return;
        setCarts([...carts, {id: Date.now(), cartName: newCart}]);
        setNewCart("");
    }

    const deleteProduct = (id) => {
        setCarts(carts.filter((p) => p.id !== id));
    }

    const updateProduct = (id, newName) => {
        setCarts(
            carts.map((p) =>
                p.id === id ? {...p, cartName: newName} : p
            ));
    };

    return (
        <div className="container">
            <div className="input-group">
                <label style={{ marginRight: "10px",fontSize: "20px" }}>Product:</label>
                <input
                    type="text"
                    placeholder="Please enter your product"
                    value={newCart}
                    onChange={(e) => setNewCart(e.target.value)}
                    style={{ width: "70%",minWidth:"300px", padding: "10px 12px" }}
                />
                <button onClick={addProduct}>Add Product</button>
            </div>

            <ul>
                {carts.map((p) => (
                    <Cart
                        key={p.id}
                        id={p.id}
                        productName={p.cartName}
                        deleteCart={() => deleteProduct(p.id)}
                        updateCart={updateProduct}
                    />
                ))}
            </ul>
        </div>
    );
};

export default AddProduct;