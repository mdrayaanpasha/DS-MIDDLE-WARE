import express from "express";

const app = express();

app.use(express.json())


app.get("/test",async(req,res)=>{
    res.status(200).json({"message":"server up!!"})
})


app.listen(3011,()=>{
    console.log("server up and running on: http://localhost:3011")
})