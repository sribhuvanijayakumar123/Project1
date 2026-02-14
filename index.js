
import express from "express";

const app = express();
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("SecureFile Scanner Backend Running");
});

app.listen(PORT, () => {
  console.log("Server is running...");
  console.log("Server running successfully");
});
