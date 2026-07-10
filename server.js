const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 3000;
app.use(express.json());
require("dotenv").config();
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MONGODB connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Marketplace API running");
});

app.listen(PORT, () => {
  console.log(`server running on PORT ${PORT}`);
});
