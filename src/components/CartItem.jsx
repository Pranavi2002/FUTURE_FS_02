// Item in the cart

import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { dispatch } = useCart();

  const handleQuantityChange = (q) => {
    if (q < 1) return;
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: item.id, quantity: q } });
  };

  return (
    <div className="card mb-3 p-2 d-flex flex-row align-items-center">
      <img src={item.image} alt={item.title} style={{ width: "80px", objectFit: "contain" }} />
      <div className="ms-3 flex-grow-1">
        <h6>{item.title}</h6>
        <div>
          <button className="btn btn-sm btn-secondary me-1" onClick={() => handleQuantityChange(item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button className="btn btn-sm btn-secondary ms-1" onClick={() => handleQuantityChange(item.quantity + 1)}>+</button>
        </div>
      </div>
      <div className="me-3">${(item.price * item.quantity).toFixed(2)}</div>
      <button className="btn btn-sm btn-danger" onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}>Remove</button>
    </div>
  );
}
