// Navbar with cart count

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

export default function Header() {
  const { state } = useCart();
  const totalItems = state.cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // redirect to home after logout
  };

  return (
    <header className="bg-dark text-white p-3">
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/" className="h4 text-white text-decoration-none">MyStore</Link>

        <nav className="d-flex align-items-center">
          <Link to="/cart" className="btn btn-outline-light me-2">
            Cart ({totalItems})
          </Link>

          {user ? (
            <>
              <Link to="/orders" className="btn btn-outline-light me-2">
                Orders
              </Link>
              <button className="btn btn-outline-warning" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-outline-success">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
