const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

// Load environment variables from atlas-credentials.env
process.loadEnvFile("./atlas-credentials.env");

const app = express();

// Built-in middleware to parse incoming JSON bodies
app.use(express.json());

// Connect to MongoDB Atlas
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Successful connection to MongoDB");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
    }
};

connectDB();

// Mount the courses router
app.use("/courses", courseRouter);

// 404 fallback for unknown routes
app.use((req, res) => {
    res.status(404).send("Page not found");
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});