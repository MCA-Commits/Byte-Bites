import { useState } from "react";

const currency = (amount) => `₹${amount.toFixed(2)}`;

export default function CartCheckout({
  items,
  onChangeQuantity,
  onNavigate,
  onPlaceOrder,
  order,
}) {
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [formError, setFormError] = useState("");
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = items.length ? 40 : 0;
  const serviceFee = items.length ? 12 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + serviceFee + tax;

  if (order) {
    return (
      <main className="page-shell app-page">
        <section className="order-success">
          <span aria-hidden="true">✓</span>
          <p className="section-kicker">THANKS FOR YOUR ORDER</p>
          <h1>Your next bite is on its way!</h1>
          <p>Demo order <strong>#{order.id}</strong> · Total {currency(order.total)}</p>
          <p className="demo-disclaimer">
            This is a demo confirmation. No payment was taken and no restaurant was notified.
          </p>
          <button className="action-button" onClick={() => onNavigate("/")} type="button">
            Back to Byte Bites
          </button>
        </section>
      </main>
    );
  }

  if (!items.length) {
    return (
      <main className="page-shell app-page">
        <section className="empty-cart">
          <span aria-hidden="true">🛍️</span>
          <h1>Your cart is waiting for something tasty</h1>
          <p>Explore local favorites and add a dish to get started.</p>
          <button className="action-button" onClick={() => onNavigate("/")} type="button">
            Explore restaurants
          </button>
        </section>
      </main>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    if (!items.length) {
      setFormError("Add at least one dish before placing your order.");
      return;
    }
    onPlaceOrder(total);
  }

  return (
    <main className="page-shell app-page">
      <button className="back-link" onClick={() => onNavigate("/")} type="button">
        ← Continue browsing
      </button>
      <div className="checkout-heading">
        <p className="section-kicker">ALMOST THERE</p>
        <h1>Your order</h1>
      </div>
      <div className="checkout-layout">
        <section className="checkout-panel">
          <h2>Your items</h2>
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt="" />
                <div className="cart-item-copy">
                  <h3>{item.name}</h3>
                  <span>{currency(item.price)} each</span>
                </div>
                <div
                  className="quantity-control"
                  role="group"
                  aria-label={`Quantity controls for ${item.name}`}
                >
                  <button
                    aria-label={`Remove one ${item.name}`}
                    onClick={() => onChangeQuantity(item.id, -1)}
                    type="button"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    aria-label={`Add one ${item.name}`}
                    onClick={() => onChangeQuantity(item.id, 1)}
                    type="button"
                  >
                    +
                  </button>
                </div>
                <strong>{currency(item.price * item.quantity)}</strong>
              </article>
            ))}
          </div>
          <button className="text-button" onClick={() => onNavigate("/")} type="button">
            + Add more items
          </button>
        </section>

        <form className="checkout-panel delivery-form" onSubmit={handleSubmit}>
          <h2>Delivery details</h2>
          <label>
            Full name
            <input
              autoCapitalize="words"
              autoComplete="name"
              name="name"
              placeholder="Your name"
              required
            />
          </label>
          <label>
            Phone number
            <input
              autoComplete="tel"
              inputMode="numeric"
              maxLength="10"
              name="phone"
              pattern="[0-9]{10}"
              placeholder="10-digit mobile number"
              required
              title="Enter a 10-digit mobile number using digits only."
              type="tel"
            />
          </label>
          <label>
            Delivery address
            <textarea
              autoComplete="street-address"
              name="address"
              placeholder="House, street, area, city, PIN code"
              required
              rows="3"
            />
          </label>
          <fieldset className="payment-options">
            <legend>Payment method</legend>
            {[
              ["upi", "UPI"],
              ["card", "Credit or debit card"],
              ["cash", "Cash on delivery"],
            ].map(([value, label]) => (
              <label className="payment-choice" key={value}>
                <input
                  checked={paymentMethod === value}
                  name="payment"
                  onChange={() => setPaymentMethod(value)}
                  type="radio"
                  value={value}
                />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="demo-payment-note">
            Demo checkout only. No payment details are collected or charged.
          </div>
          <div className="price-breakdown">
            <p><span>Subtotal</span><span>{currency(subtotal)}</span></p>
            <p><span>Delivery</span><span>{currency(deliveryFee)}</span></p>
            <p><span>Service fee</span><span>{currency(serviceFee)}</span></p>
            <p><span>Taxes</span><span>{currency(tax)}</span></p>
            <p className="price-total" aria-live="polite">
              <strong>Total</strong><strong>{currency(total)}</strong>
            </p>
          </div>
          <button className="action-button place-order-button" type="submit">
            Place demo order · {currency(total)}
          </button>
        </form>
      </div>
    </main>
  );
}
