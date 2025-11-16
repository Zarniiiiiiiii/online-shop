// src/components/Checkout.jsx
import { useState } from "react";
import { useShop } from "../context/ShopContext";

export default function Checkout() {
  const { getCartDetailedItems, getCartTotal, placeOrder } = useShop();
  const [message, setMessage] = useState(null);
  const items = getCartDetailedItems();
  const total = getCartTotal();

  if (items.length === 0) {
    return <p>Nu ai produse în coș pentru a finaliza comanda.</p>;
  }

  function handlePlaceOrder() {
    const result = placeOrder();
    setMessage(result.message);
  }

  return (
    <div>
      <h2>Finalizare comandă</h2>

      <h3>Rezumat coș</h3>
      <ul>
        {items.map((item) => (
          <li key={item.productId}>
            {item.product.name} x {item.quantity} = {item.subtotal} RON
          </li>
        ))}
      </ul>

      <h3>Total: {total} RON</h3>

      <h4>Simulare date plată</h4>
      <p>(Aici poți adăuga ulterior formulare pentru card, adresă etc.)</p>

      <button onClick={handlePlaceOrder}>Plasează comanda (simulare plată)</button>

      {message && <p style={{ marginTop: "1rem" }}>{message}</p>}
    </div>
  );
}
