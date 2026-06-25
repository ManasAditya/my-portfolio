import express from "express";
import cors from "cors";
import { resend } from "./resend.js";

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   HEALTH CHECK
========================= */
app.get("/", (req, res) => {
  res.send("Resend backend running 🚀");
});

/* =========================
   SEND EMAIL
========================= */
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "manas.aditya08@gmail.com",
      subject: `Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    console.log("EMAIL SENT:", result);

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });

  } catch (err) {
    console.log("RESEND ERROR:", err);

    return res.status(500).json({
      success: false,
      error: "Email failed",
    });
  }
});

/* =========================
   START SERVER
========================= */
app.listen(5801, () => {
  console.log("Server running on port 5801 🚀");
});