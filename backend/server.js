// Importing Express
const express = require("express");

// Creating Express application
const app = express();

// port
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "Sweety API is running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Sweety backend is running on port ${PORT}`);
});