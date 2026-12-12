const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const errorRoutes = require("./routes/errorRoutes");

dotenv.config();

const app = express();

// Middleware

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());

// Health check

app.get("/", (req, res) => {
    res.send("FixMemory backend is running");
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "FixMemory API is working",
        status: "success"
    });
});

// Error record routes

app.use("/api/errors", errorRoutes);

// Handle unknown endpoints

app.use((req, res) => {
    res.status(404).json({
        message: "API endpoint not found"
    });
});

// Global error handling

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON data"
        });
    }

    console.error("Server error:", error.name);

    res.status(500).json({
        message: "Internal server error"
    });
});

// Start server after database connection

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});