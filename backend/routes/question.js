import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { protect } from "../middlewares/protect.middleware.js";
import {createQuestion, deleteQuestion, getQuestionsByAssessmentId, updateQuestion } from "../controllers/question.controller.js";

let router = express.Router();

router.post("/createQuestion/:assessmentId", authMiddleware, protect("teacher"), createQuestion);

router.get("/getQuestions/:assessmentId", authMiddleware, protect("teacher", "student"), getQuestionsByAssessmentId);

router.put("/updateQuestion/:assessmentId/:questionId", authMiddleware, protect("teacher"), updateQuestion);

router.delete("/deleteQuestion/:assessmentId/:questionId", authMiddleware, protect("teacher"), deleteQuestion);

export default router;
