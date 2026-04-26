import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function RegistrationPage({ onRegister }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [feedback, setFeedback] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = onRegister(formData);
    setFeedback(result.message);

    if (result.ok) {
      navigate("/catalogue");
    }
  };

  return (
    <section className="auth-layout">
      <div className="form-panel">
        <p className="section-kicker">Registration</p>
        <h1>Create your Orange Cart account.</h1>
        <p className="section-note">
          Save your details, track orders, and move through checkout faster.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
            />
          </label>
          {feedback ? <p className="status-text">{feedback}</p> : null}
          <button className="button-primary button-full" type="submit">
            Create account
          </button>
        </form>
        <p className="redirect-copy">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>

      <div className="side-panel">
        <span className="hero-chip">Benefits</span>
        <h2>One account for wishlist, delivery, and order updates.</h2>
        <ul className="feature-list">
          <li>Fast checkout for repeat orders</li>
          <li>Easy order status tracking</li>
          <li>Personalized picks for your style</li>
        </ul>
      </div>
    </section>
  );
}

export default RegistrationPage;
