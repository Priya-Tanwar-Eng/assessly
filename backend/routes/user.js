import express from "express";
const router = express.Router()

router.post("/register",(req,res)=>{
    res.send("This is signup route")
})

router.post("/login",(req,res)=>{
    res.send("This is signup route")
})

router.get("/profile",(req,res)=>{
    res.send("This is profile route")
})

export default router