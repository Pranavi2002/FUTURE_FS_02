// Shopping cart

import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

export default function Cart() {
  const { state } = useCart();
  const total = state.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (state.cartItems.length === 0) return <div className="container my-4">Cart is empty</div>;

  return (
    <div className="container my-4">
      {state.cartItems.map(item => <CartItem key={item.id} item={item} />)}
      <div className="mt-3 fw-bold fs-5">Total: ${total.toFixed(2)}</div>
      <Link to="/checkout" className="btn btn-success mt-2">Proceed to Checkout</Link>
    </div>
  );
}

