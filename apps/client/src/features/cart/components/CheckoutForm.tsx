import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { useCart } from "../context/CartContext";

const OWNER_WHATSAPP = "917887861796";
const OWNER_EMAIL = "hasnainbagwan111@gmail.com";
const initialForm = { studentName: "", phone: "", email: "", college: "", deliveryAddress: "" };

export function CheckoutForm() {
  const { items, totalAmount } = useCart();
  const [form, setForm] = useState(initialForm);
  const formRef = useRef<HTMLFormElement>(null);

  function createOrderMessage() {
    const orderLines = items.map((item) =>
      `• ${item.name} × ${item.quantity} — ₹${(item.price * item.quantity).toLocaleString("en-IN")}`
    );
    return [
      "TRUSTDENT SUPPLIES — NEW ORDER",
      "",
      ...orderLines,
      "",
      `ORDER TOTAL: ₹${totalAmount.toLocaleString("en-IN")}`,
      "",
      "CUSTOMER DETAILS",
      `Name: ${form.studentName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `College: ${form.college}`,
      `Delivery address: ${form.deliveryAddress}`
    ].join("\n");
  }

  function sendWhatsAppOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.assign(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(createOrderMessage())}`);
  }

  function sendEmailOrder(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    if (!formRef.current?.reportValidity()) return;
    const subject = encodeURIComponent("New Trustdent Supplies order");
    const body = encodeURIComponent(createOrderMessage());
    window.location.assign(`mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`);
  }

  return (
    <form className="checkout-form" ref={formRef} onSubmit={sendWhatsAppOrder}>
      <h2>Delivery details</h2>
      <p className="checkout-intro">Add your details and send your itemised order directly to Trustdent.</p>

      <label>
        Full name
        <input required autoComplete="name" maxLength={100} value={form.studentName} onChange={(event) => setForm({ ...form, studentName: event.target.value })} />
      </label>
      <label>
        Contact number
        <input required type="tel" autoComplete="tel" maxLength={20} value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
      </label>
      <label>
        Email address
        <input required type="email" autoComplete="email" maxLength={254} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      </label>
      <label>
        College name
        <input required autoComplete="organization" maxLength={150} value={form.college} onChange={(event) => setForm({ ...form, college: event.target.value })} />
      </label>
      <label>
        College delivery address
        <textarea required autoComplete="street-address" maxLength={500} value={form.deliveryAddress} onChange={(event) => setForm({ ...form, deliveryAddress: event.target.value })} />
      </label>

      <p className="checkout-total">Order total <strong>₹{totalAmount.toLocaleString("en-IN")}</strong></p>

      <button className="button button-primary" disabled={!items.length}>
        <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
        Send order on WhatsApp
      </button>
      <button className="button button-secondary" type="button" disabled={!items.length} onClick={sendEmailOrder}>
        <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
        Send by email
      </button>

      <p className="checkout-note">Your order opens as a ready-to-send message. Confirm sending in WhatsApp or your email app.</p>
    </form>
  );
}
