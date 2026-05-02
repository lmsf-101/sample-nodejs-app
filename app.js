const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Main route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Simple API endpoint for contact form
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log(`[Contact] From: ${name} <${email}> — ${message}`);
  res.json({ success: true, message: "Message received!" });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`Axion Consulting running at http://localhost:${PORT}`);
});