const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const studentRoutes = require("./routes/studentRoutes");
const bookRoutes = require("./routes/bookRs");
const borrowingRoutes = require("./routes/borrowingRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/students", studentRoutes);

app.use("/books", bookRoutes);
app.use("/borrowings", borrowingRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
