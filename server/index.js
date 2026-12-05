
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

dotenv.config();

// Database connection
const Connection = require("./database/db");

// Routes
const userRoute = require("./Routes/route");
const donorRoute = require("./Routes/donorRoute");
const memberRoute = require("./Routes/memberRoute");
const volunteerRoute = require("./Routes/volunteerRoute");
const complaintRoute = require("./Routes/complaintRoute");
const adminRoute = require("./Routes/adminRoute");

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/complaint", complaintRoute);
app.use("/api/admin", adminRoute);


// Connect MongoDB
Connection();

// API routes
app.use("/api/user", userRoute);
app.use("/api/donor", donorRoute);
app.use("/api/member", memberRoute);
app.use("/volunteer", volunteerRoute);

// Test route
app.get("/", (req, res) => {
  res.send("NGO Waste Food Backend Server is Running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server Running On Port Number ${PORT}`);
});
