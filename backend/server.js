require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/membership", require("./routes/membershipRoutes"));
app.use("/api/transactions", require("./routes/transactionRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));