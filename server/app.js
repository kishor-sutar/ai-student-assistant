const express = require("express");
const cors = require("cors");
const aiRoutes = require("./routes/ai.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/ai", aiRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

module.exports = app;
