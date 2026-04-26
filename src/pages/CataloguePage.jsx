import { Link } from "react-router-dom";

function CataloguePage({ products, cartItems, onAddToCart }) {
  const cartLookup = cartItems.reduce((result, item) => {
    result[item.id] = item.quantity;
    return result;
  }, {});

  return (
    <section className="page-stack">
      <div className="hero-panel">
        <div className="hero-copy">
          <span className="hero-chip">Orange Season</span>
          <h1>Curated essentials for a brighter everyday cart.</h1>
          <p>
            Discover simple fashion and lifestyle picks made to feel clean,
            modern, and easy to wear or carry.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#catalogue-grid">
              Shop now
            </a>
            <Link className="button-secondary" to="/about">
              Our story
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <p className="hero-card-label">Featured Set</p>
          <h2>Fresh tones, quiet design, premium basics.</h2>
          <p className="section-note">
            Your kart currently holds{" "}
            {cartItems.length === 0
              ? "no items"
              : `${cartItems.length} product${cartItems.length > 1 ? "s" : ""}`}
            .
          </p>
          <div className="hero-metrics">
            <div>
              <span>24h</span>
              <p>Dispatch support</p>
            </div>
            <div>
              <span>120+</span>
              <p>Minimal picks</p>
            </div>
            <div>
              <span>4.9</span>
              <p>User rating</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-head">
        <div>
          <p className="section-kicker">Catalogue</p>
          <h2>Selected products</h2>
        </div>
        <p className="section-note">Balanced style with a warm orange identity.</p>
      </div>

      <div className="product-grid" id="catalogue-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <span className="product-tag">{product.tag}</span>
            <div className="product-visual">{product.title.slice(0, 2)}</div>
            <div className="product-info">
              <div className="product-topline">
                <h3>{product.title}</h3>
                <span>${product.price}</span>
              </div>
              <p>{product.description}</p>
              <div className="cart-inline">
                <button
                  className="button-primary"
                  type="button"
                  onClick={() => onAddToCart(product)}
                >
                  Add to kart
                </button>
                <span className="quantity-pill">
                  In kart: {cartLookup[product.id] ?? 0}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CataloguePage;
