import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav style={{ padding: 10, background: "#222", color: "white" }}>
      <Link to="/" style={{ margin: "0 10px", color: "white" }}>Home</Link>
      <Link to="/products" style={{ margin: "0 10px", color: "white" }}>Products</Link>
      <Link to="/about" style={{ margin: "0 10px", color: "white" }}>About</Link>
      <Link to="/cart" style={{ margin: "0 10px", color: "white" }}>
        Cart ({cart.length})
      </Link>
    </nav>
  );
}
