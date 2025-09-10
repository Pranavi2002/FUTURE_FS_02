// Footer.jsx

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-4">
      <div className="container text-center">
        <h5>MyStore</h5>
        <p>Your one-stop shop for everything!</p>
        <div className="mb-2">
          <Link to="/" className="text-white me-3 text-decoration-none">Home</Link>
          <Link to="/cart" className="text-white me-3 text-decoration-none">Cart</Link>
          <Link to="/checkout" className="text-white text-decoration-none">Checkout</Link>
        </div>
        <small>© {new Date().getFullYear()} MyStore. All rights reserved.</small>
      </div>
    </footer>
  );
}
