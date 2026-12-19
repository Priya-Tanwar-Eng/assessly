
import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { protect } from "../middlewares/protect.middleware.js";

let router = express.Router();

// Assessment routes

router.post("/create", authMiddleware, protect("teacher"),(req, res) => {
    res.send("This is create assessment route");
});

router.get(
    "/getById/:id",
    authMiddleware,
    protect("teacher", "student"),
    (req, res) => {
        res.send("This is get assessment by id route");
    }
);

router.put("/updateById/:id", authMiddleware, protect("teacher"), (req, res) => {
    res.send("This is update assessment route");
});

router.delete("/deleteById/:id", authMiddleware, protect("teacher"), (req, res) => {
    res.send("This is delete assessment route");
});

export default router;
