const express = require("express");

const app = express();

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("CI/CD Pipeline Working Successfully 🚀");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});