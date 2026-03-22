import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRouter from "./routes/auth.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Basic health check route
app.get("/", (req, res) => {
    res.status(200).json({ message: "Server is running successfully" });
});

app.use("/api/auth", authRouter)

export default app;

