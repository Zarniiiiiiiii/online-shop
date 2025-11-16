// src/components/Cart.jsx
import { useShop } from "../context/ShopContext";

export default function Cart({ goToCheckout }) {
  const {
    getCartDetailedItems,
    getCartTotal,
    removeFromCart,
    updateQuantity,
  } = useShop();

  const items = getCartDetailedItems();
  const total = getCartTotal();

  if (items.length === 0) {
    return <p>Coșul este gol.</p>;
  }

  return (
    <div>
      <h2>Coș de cumpărături</h2>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Produs</th>
            <th>Preț</th>
            <th>Cantitate</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.productId}>
              <td>{item.product.name}</td>
              <td>{item.product.price} RON</td>
              <td>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.productId, Number(e.target.value))
                  }
                />
              </td>
              <td>{item.subtotal} RON</td>
              <td>
                <button onClick={() => removeFromCart(item.productId)}>
                  Șterge
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: {total} RON</h3>

      <button onClick={goToCheckout}>Continuă la plată</button>
    </div>
  );
}
