const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "SENING_GMAILING@gmail.com",
      pass: "GMAIL_APP_PASSWORD"
    }
  });

  try {
    await transporter.sendMail({
      from: email,
      to: "SENING_GMAILING@gmail.com",
      subject: "Portfolio Contact",
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    });

    res.json({ success: true });

  } catch (error) {
    res.status(500).json({ success: false });
  }
});

app.listen(3000, () => console.log("Server 3000 da ishlayapti"));