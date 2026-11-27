import "dotenv/config";

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import shoeRoute from "./routes/shoeRoute.js";

const app = express();

const port = process.env.PORT || 8000;
const mongoURI = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());

app.use("/shoe", shoeRoute);

const startServer = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Database connected successfully.");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

startServer();