import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductItem({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 10, width: 200 }}>
      <img src={product.image} alt={product.title} width="100" height="100" />
      <h4 style={{ fontSize: 14 }}>{product.title.slice(0, 30)}...</h4>
      <p><b>${product.price}</b></p>
      <button onClick={() => addToCart(product)}>Thêm vào giỏ</button>
    </div>
  );
}
