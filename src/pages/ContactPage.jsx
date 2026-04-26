import { useState } from "react";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [feedback, setFeedback] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFeedback("Please complete all contact fields.");
      return;
    }

    setFeedback("Your message has been sent.");
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="page-stack">
      <div className="section-head">
        <div>
          <p className="section-kicker">Contact</p>
          <h1>Let's stay connected.</h1>
        </div>
        <p className="section-note">Send a quick message and our team will reply soon.</p>
      </div>

      <div className="contact-layout">
        <form className="form-panel" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              name="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message"
              value={formData.message}
              onChange={handleChange}
            />
          </label>
          {feedback ? <p className="status-text">{feedback}</p> : null}
          <button className="button-primary button-full" type="submit">
            Send message
          </button>
        </form>

        <div className="side-panel">
          <h2>Support that feels direct and personal.</h2>
          <div className="contact-points">
            <div>
              <span>Email</span>
              <p>hello@orangecart.shop</p>
            </div>
            <div>
              <span>Phone</span>
              <p>+91 90000 12345</p>
            </div>
            <div>
              <span>Studio</span>
              <p>12 Market Lane, Chennai</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
