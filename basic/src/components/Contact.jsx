import { useState } from "react";
import { portfolioData } from "../data/portfolioData";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  async function handleSend() {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("http://localhost:5801/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus({ type: "success", text: "Message sent! I'll get back to you soon." });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus({ type: "error", text: "Failed to send the message. Please try again." });
      console.log(err);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section">
      <div className="section-head">
        <span className="eyebrow">Get In Touch</span>
        <h2>Contact Me</h2>
        <p>
          Have a project idea, an internship opportunity, or just want to say
          hi? My inbox is always open.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Let's build something together</h3>
          <p>
            I'm always happy to connect and talk about web development and
            cloud computing.
          </p>
          <a className="mail-link" href={`mailto:${portfolioData.email}`}>
            {portfolioData.email}
          </a>

          <div className="contact-links">
            <a
              href={portfolioData.instagram}
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              Instagram
            </a>

            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="contact-card">
          <div className="field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              placeholder="Tell me about your project or opportunity..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button onClick={handleSend} className="btn" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <div className={`form-status ${status.type}`}>{status.text}</div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;