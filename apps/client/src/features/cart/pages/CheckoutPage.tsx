import { Link } from "react-router-dom";
import { CheckoutForm } from "../components/CheckoutForm";
import { useCart } from "../context/CartContext";

export function CheckoutPage() {
  const { items, updateQuantity, removeFromCart, totalAmount } = useCart();
  return (
      <main className="checkout-page">
        <section className="cart-panel">
          <p className="eyebrow">Your selection</p>
          <h1>Shopping cart</h1>
          {!items.length && <p>Your cart is empty. <Link to="/">Browse products</Link></p>}
          {items.map((item) => (
            <article className="cart-row" key={item.product}>
              <img src={item.imageUrl || "/images/fallback-instrument.svg"} alt="" onError={(event) => { event.currentTarget.src = "/images/fallback-instrument.svg"; }} />
              <div><h3>{item.name}</h3><p>₹{item.price.toLocaleString("en-IN")}</p></div>
              <div className="quantity-controls">
                <button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.product, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.product, item.quantity + 1)}>+</button>
                <button className="remove-button" onClick={() => removeFromCart(item.product)}>Remove</button>
              </div>
            </article>
          ))}
          {!!items.length && <p className="cart-total">Total <strong>₹{totalAmount.toLocaleString("en-IN")}</strong></p>}
        </section>
        {!!items.length && <CheckoutForm />}
      </main>
  );
}
