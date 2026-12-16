
import express from "express";

let router = express.Router();

// Attempt routes

router.post("/submit", (req, res) => {
    res.send("This is submit assessment route");
});

router.get("/getByStudentId/:studentId", (req, res) => {
    res.send("This is get attempts by student id route");
});

router.get("/getByAssessmentId/:assessmentId", (req, res) => {
    res.send("This is get attempts by assessment id route");
});

export default router;
