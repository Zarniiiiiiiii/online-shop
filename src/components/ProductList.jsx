// src/components/ProductList.jsx
import { useShop } from "../context/ShopContext";

export default function ProductList() {
  const { products, addToCart } = useShop();

  return (
    <div>
      <h2>Produse</h2>
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <h3>{p.name}</h3>
            <p className="description">{p.description}</p>
            <p><strong>Preț:</strong> {p.price} RON</p>
            <p>
              <strong>Stoc:</strong>{" "}
              {p.stock > 0 ? p.stock : "Indisponibil"}
            </p>
            <button
              disabled={p.stock === 0}
              onClick={() => addToCart(p.id)}
            >
              {p.stock === 0 ? "Stoc epuizat" : "Adaugă în coș"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
