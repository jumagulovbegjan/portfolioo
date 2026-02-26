const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Frontenddan keladigan ma’lumotni qabul qilamiz
app.post("/contact", (req, res) => {
  console.log(req.body); // Konsolga chiqaradi
  res.json({ message: "Success" }); // Frontendga javob
});

app.listen(3000, () => console.log("Server 3000 da ishlayapti"));