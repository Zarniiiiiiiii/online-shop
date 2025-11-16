// src/components/OrderHistory.jsx
import { useShop } from "../context/ShopContext";

export default function OrderHistory() {
  const { orders } = useShop();

  if (orders.length === 0) {
    return <p>Nu ai comenzi plasate încă.</p>;
  }

  return (
    <div>
      <h2>Istoric comenzi</h2>
      {orders.map((order) => (
        <div key={order.id} className="card">
          <h3>Comanda #{order.id}</h3>
          <p><strong>Data:</strong> {order.date}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <ul>
            {order.items.map((item) => (
              <li key={item.productId}>
                {item.product.name} x {item.quantity} = {item.subtotal} RON
              </li>
            ))}
          </ul>
          <p><strong>Total:</strong> {order.total} RON</p>
        </div>
      ))}
    </div>
  );
}
