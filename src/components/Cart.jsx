import { useState } from "react";

const Cart = ({ id, productName, deleteCart, updateCart }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedName, setEditedName] = useState(productName);

    const handleSave = () => {
        if (!editedName.trim()) return;
        updateCart(id, editedName);
        setIsEditing(false);
    };

    return (
        <li>
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                    />
                    <div className="btn-group">
                        <button onClick={handleSave}>Save</button>
                        <button onClick={deleteCart} style={{ color: "red" }}>
                            X
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <h2>{productName}</h2>
                    <div className="btn-group">
                        <button onClick={() => setIsEditing(true)}>Edit</button>
                        <button onClick={deleteCart} style={{ color: "red" }}>
                            X
                        </button>
                    </div>
                </>
            )}
        </li>
    );
};

export default Cart;