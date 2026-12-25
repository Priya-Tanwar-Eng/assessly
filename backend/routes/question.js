import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { protect } from "../middlewares/protect.middleware.js";

let router = express.Router();

// Question routes

router.post("/create", authMiddleware, protect("teacher"), (req, res) => {
    res.send("This is create question route");
});

router.get("/getByAssessmentId/:assessmentId", authMiddleware, protect("teacher","student"), (req, res) => {
    res.send("This is get questions by assessment id route");
});

router.put("/updateById/:id", authMiddleware, protect("teacher"), (req, res) => {
    res.send("This is update question route");
});

router.delete("/deleteById/:id", authMiddleware, protect("teacher"), (req, res) => {
    res.send("This is delete question route");
});

export default router;
