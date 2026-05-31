const mongoose = require("mongoose");
require("dotenv").config();

const mongoURL =
  process.env.MONGODB_URL ||
  process.env.MONGODB_URL_LOCAL || "mongodb://127.0.0.1:27017/voting_app";

mongoose
  .connect(mongoURL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err.message);
  });

module.exports = mongoose.connection;