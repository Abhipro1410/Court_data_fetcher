const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

const courtRoutes = require("./routes/courtRoutes");
const errorHandler = require("./utils/errorHandler");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/court", courtRoutes);
app.use(errorHandler); // custom error middleware

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(5000, () => console.log("🚀 Server running at http://localhost:5000"));
  })
  .catch((err) => console.error("❌ MongoDB error:", err));
