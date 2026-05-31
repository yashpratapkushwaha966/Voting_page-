const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./db");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://votingpage-theta.vercel.app"
  ],
  credentials: true
}));

app.use(express.json());

const userRoutes = require("./routes/userRoutes");
const candidateRoutes = require("./routes/candidateRoutes");

app.use("/user", userRoutes);
app.use("/candidate", candidateRoutes);

app.get("/", (req, res) => {
  res.send("Voting API is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`listening on port ${PORT}`);
});