//1. import dependencies
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//import dotenv to load environment variables from .env file
require("dotenv").config();

//Step 6: Import routes
const userRoutes = require("./routes/userRoutes");
const goalRoutes = require("./routes/goalRoutes");

//2. initialize the express app
const app = express();

//3. Define a port
const port = process.env.PORT;

//4. mount middleware
app.use(cors());
app.use(express.json());

//Step 7. Mount routes
app.use("/api/auth", userRoutes);
app.use("/api/goals", goalRoutes);

//5. run/start the server
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to database");

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
  }
};

start();

//sWuOuMHuf7nPHTRP
