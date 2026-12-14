const express = require("express");
const app = express();

app.get("/api/halo", (req, res) => {
  res.json({ pesan: "Server chatbot berjalan" });
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});