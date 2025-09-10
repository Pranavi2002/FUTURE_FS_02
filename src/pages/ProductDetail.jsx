// Product details

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { dispatch } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="container my-4">Loading...</div>;

  const addToCart = () => {
    dispatch({ type: "ADD_TO_CART", payload: product });
    navigate("/cart");
  };

  return (
    <div className="container my-4 d-flex flex-column flex-md-row gap-3">
      <img src={product.image} alt={product.title} className="img-fluid" style={{ maxWidth: "300px", objectFit: "contain" }} />
      <div>
        <h2>{product.title}</h2>
        <p className="fs-5">${product.price}</p>
        <p>{product.description}</p>
        <button className="btn btn-success" onClick={addToCart}>Add to Cart</button>
      </div>
    </div>
  );
}
