const express = require("express");
const cors = require("cors");

const dogRoutes = require("./routes/dogRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", dogRoutes); // 🔥 THIS IS REQUIRED

app.listen(3000, () => {
  console.log("Server running on port 3000");
});