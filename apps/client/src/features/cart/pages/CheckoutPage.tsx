import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { CheckoutForm } from "../components/CheckoutForm";
import { useCart } from "../context/CartContext";
import { productFallback, productImage } from "../../catalog/lib/productImage";

export function CheckoutPage() {
  const { items, count, updateQuantity, removeFromCart, totalAmount } = useCart();

  return (
    <main className="checkout-page">
      <section className="cart-panel" aria-labelledby="cart-title">
        <header className="cart-header">
          <h1 id="cart-title">Cart</h1>
          <p className="result-count">{count} {count === 1 ? "item" : "items"}</p>
        </header>

        {!items.length ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link className="button button-secondary" to="/products">Browse the catalogue</Link>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li className="cart-row" key={item.product}>
                  <img
                    src={productImage(item)}
                    alt=""
                    onError={(event) => { event.currentTarget.src = productFallback(item); }}
                  />
                  <div className="cart-row-main">
                    <h2>{item.name}</h2>
                    <p>₹{item.price.toLocaleString("en-IN")} each</p>
                  </div>
                  <div className="quantity-controls">
                    <button
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => updateQuantity(item.product, item.quantity - 1)}
                    >
                      <Minus size={14} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => updateQuantity(item.product, item.quantity + 1)}
                    >
                      <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                  <span className="cart-line-total">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(item.product)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <X size={15} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-footer">
              <Link className="cart-continue" to="/products">Continue shopping</Link>
              <p className="cart-total">Total <strong>₹{totalAmount.toLocaleString("en-IN")}</strong></p>
            </div>
          </>
        )}
      </section>

      {!!items.length && <CheckoutForm />}
    </main>
  );
}
