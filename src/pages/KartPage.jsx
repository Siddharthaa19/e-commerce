import { useState } from "react";
import { Link } from "react-router-dom";

function KartPage({ cartItems, onIncrease, onDecrease, onRemove, onCheckout }) {
  const [feedback, setFeedback] = useState("");
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const delivery = cartItems.length > 0 ? 8 : 0;
  const total = subtotal + delivery;

  const handleCheckout = () => {
    const result = onCheckout();
    setFeedback(result.message);
  };

  return (
    <section className="page-stack">
      <div className="section-head">
        <div>
          <p className="section-kicker">Kart</p>
          <h1>Your selected items</h1>
        </div>
        <p className="section-note">Review your picks before heading to checkout.</p>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <h2>Your kart is empty.</h2>
              <p>Start with the catalogue and add a few pieces you like.</p>
              <Link className="button-primary" to="/catalogue">
                Browse catalogue
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-badge">{item.title.slice(0, 2)}</div>
                <div className="cart-copy">
                  <h3>{item.title}</h3>
                  <p>{item.tag}</p>
                </div>
                <div className="cart-controls">
                  <button
                    className="button-secondary mini-button"
                    type="button"
                    onClick={() => onDecrease(item.id)}
                  >
                    -
                  </button>
                  <span className="quantity-pill">Qty {item.quantity}</span>
                  <button
                    className="button-secondary mini-button"
                    type="button"
                    onClick={() => onIncrease(item.id)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-meta">
                  <strong>${item.price * item.quantity}</strong>
                  <button
                    className="text-button"
                    type="button"
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <aside className="summary-panel">
          <p className="section-kicker">Summary</p>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>${subtotal}</strong>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <strong>${delivery}</strong>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <strong>${total}</strong>
          </div>
          {feedback ? <p className="status-text">{feedback}</p> : null}
          <button
            className="button-primary button-full"
            type="button"
            onClick={handleCheckout}
            disabled={cartItems.length === 0}
          >
            Place order
          </button>
        </aside>
      </div>
    </section>
  );
}

export default KartPage;
