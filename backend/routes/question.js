
import express from "express";

let router = express.Router();

// Question routes

router.post("/create", (req, res) => {
    res.send("This is create question route");
});

router.get("/getByAssessmentId/:assessmentId", (req, res) => {
    res.send("This is get questions by assessment id route");
});

router.put("/updateById/:id", (req, res) => {
    res.send("This is update question route");
});

router.delete("/deleteById/:id", (req, res) => {
    res.send("This is delete question route");
});

export default router;
