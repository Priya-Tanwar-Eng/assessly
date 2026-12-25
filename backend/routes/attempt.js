
import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { protect } from "../middlewares/protect.middleware.js";

let router = express.Router();

// Attempt routes

router.post("/submit",authMiddleware,protect("student"),(req, res) => {
    res.send("This is submit assessment route");
});

router.get(
    "/my-attempts",
    authMiddleware,
    protect("student"),
    (req, res) => {
        res.send("This is get my attempts route");
    }
);

router.get("/getByAssessmentId/:assessmentId", authMiddleware, protect("teacher"), (req, res) => {
    res.send("This is get attempts by assessment id route");
});

export default router;