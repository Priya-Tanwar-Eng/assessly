
import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { protect } from "../middlewares/protect.middleware.js";
import { createAssessment, deleteAssessmentById, getAssessmentById, updateAssessmentById } from "../controllers/assessment.controller.js";

let router = express.Router();

router.post("/create", authMiddleware, protect("teacher"),createAssessment);

router.get(
    "/getById/:id",
    authMiddleware,
    protect("teacher", "student"),
    getAssessmentById
);

router.put("/updateById/:id", authMiddleware, protect("teacher"), updateAssessmentById);

router.delete("/deleteById/:id", authMiddleware, protect("teacher"), deleteAssessmentById);

export default router;
