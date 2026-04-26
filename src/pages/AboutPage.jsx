function AboutPage() {
  return (
    <section className="page-stack">
      <div className="hero-panel simple-hero">
        <div className="hero-copy">
          <p className="section-kicker">About</p>
          <h1>We build a lighter kind of ecommerce experience.</h1>
          <p>
            Orange Cart focuses on fewer, better items and a cleaner journey
            from discovery to delivery.
          </p>
        </div>
        <div className="hero-card">
          <p className="hero-card-label">What matters</p>
          <h2>Thoughtful product selection, warm visual identity, simple flow.</h2>
        </div>
      </div>

      <div className="about-grid">
        <article className="info-card">
          <h3>Our vision</h3>
          <p>
            Create a store that feels calm, premium, and easy to navigate for
            everyday shopping.
          </p>
        </article>
        <article className="info-card">
          <h3>Our approach</h3>
          <p>
            Blend minimalist layout, strong product focus, and a warm orange
            palette without visual clutter.
          </p>
        </article>
        <article className="info-card">
          <h3>Our promise</h3>
          <p>
            Keep the experience direct, responsive, and welcoming across all
            major pages in the store.
          </p>
        </article>
      </div>
    </section>
  );
}

export default AboutPage;
