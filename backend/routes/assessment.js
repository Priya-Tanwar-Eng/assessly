
import express from "express";

let router = express.Router();

// Assessment routes

router.post("/create", (req, res) => {
    res.send("This is create assessment route");
});

router.get("/getById/:id", (req, res) => {
    res.send("This is get assessment by id route");
});

router.put("/updateById/:id", (req, res) => {
    res.send("This is update assessment route");
});

router.delete("/deleteById/:id", (req, res) => {
    res.send("This is delete assessment route");
});

export default router;
