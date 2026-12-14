const express = require("express");
const app = express();

app.use(express.json());

app.get("/api/halo", (req, res) => {
  res.json({ pesan: "Server chatbot berjalan" });
});

app.post("/api/chat", (req, res) => {
  const pesan = req.body.pesan || "";
  res.json({ jawaban: "Kamu bilang: " + pesan });
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});