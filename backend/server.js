import "dotenv/config";
import express from "express";

import userRoutes from "./routes/user.js";
import assessmentRoutes from "./routes/assessment.js";
import questionRoutes from "./routes/question.js";
import attemptRoutes from "./routes/attempt.js";
import connectDB from "./config/db.js";

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/attempts", attemptRoutes);

const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();