import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [feedback, setFeedback] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = onLogin(formData);
    setFeedback(result.message);

    if (result.ok) {
      navigate("/catalogue");
    }
  };

  return (
    <section className="auth-layout">
      <div className="form-panel compact-panel">
        <p className="section-kicker">Login</p>
        <h1>Welcome back.</h1>
        <p className="section-note">
          Sign in to view your saved items and continue your shopping journey.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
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
            Password
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </label>
          {feedback ? <p className="status-text">{feedback}</p> : null}
          <button className="button-primary button-full" type="submit">
            Sign in
          </button>
        </form>
        <p className="redirect-copy">
          Need an account? <Link to="/register">Register here</Link>
        </p>
      </div>

      <div className="side-panel side-panel-light">
        <span className="hero-chip">Easy Access</span>
        <h2>Return to a clean, simple shopping space made for daily essentials.</h2>
      </div>
    </section>
  );
}

export default LoginPage;
