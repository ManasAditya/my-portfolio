import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function sendMessage() {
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

      alert("Sent 🚀");

      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      alert("Failed to send ❌");
      console.log(err);
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <h2>Contact Me</h2>

      <div className="contact-card compact">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage} className="btn small-btn">
          Send
        </button>
        <div className="contact-links">
  <a
    href="https://www.instagram.com/manas.aditya24?igsh=YW5jdmE4a3I0ODZr"
    target="_blank"
    rel="noreferrer"
    className="contact-btn insta"
  >
    Instagram
  </a>

  <a
    href="https://www.linkedin.com/in/manas-a-02a9653a5"
    target="_blank"
    rel="noreferrer"
    className="contact-btn linkedin"
  >
    LinkedIn
  </a>
</div>
      </div>
    </section>
  );
}

export default Contact;