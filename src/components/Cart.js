import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2);

  return (
    <div style={{ padding: 20 }}>
      <h2>🛒 Giỏ hàng</h2>
      {cart.length === 0 ? (
        <p>Chưa có sản phẩm nào trong giỏ.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                borderBottom: "1px solid #ccc",
                padding: 10,
              }}
            >
              <img src={item.image} width="50" alt="" />
              <div>
                <h4>{item.title.slice(0, 40)}...</h4>
                <p>
                  SL: {item.qty} | Giá: ${(item.price * item.qty).toFixed(2)}
                </p>
              </div>
              <button onClick={() => removeFromCart(item.id)}>❌ Xóa</button>
            </div>
          ))}
          <h3>Tổng cộng: ${total}</h3>
        </>
      )}
    </div>
  );
}
