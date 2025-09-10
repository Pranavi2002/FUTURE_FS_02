import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { useState } from "react";

export default function Checkout() {
  const { state, dispatch } = useCart();
  const { user, addOrder } = useUser();
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address) return alert("Fill all fields!");
    
    // Save order for logged-in user
    if (user) {
      addOrder({ user: user.email, items: state.cartItems, date: new Date().toLocaleString() });
    }

    setOrderPlaced(true);
    dispatch({ type: "CLEAR_CART" });
  };

  if (orderPlaced) return <div className="container mt-4 alert alert-success">Order Placed Successfully!</div>;

  return (
    <form onSubmit={handleSubmit} className="container mt-4" style={{ maxWidth: 500 }}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="form-control mb-2" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="form-control mb-2" />
      <textarea name="address" value={form.address} onChange={handleChange} placeholder="Address" className="form-control mb-2" />
      <button type="submit" className="btn btn-success w-100">Place Order</button>
    </form>
  );
}
