
const express = require("express");
const app = express()

 const PORT = process.env.PORT || 4000

app.use(express.json());

const users = [
    
        {id:1, name: "Maya"},
        {id:2, name :"Albie"},
        {id:3, name:"Hughs"},
        {id:4 ,name :"Diya"}
 

]

app.get("/",(req,res)=>{
    res.json({
        message:"Welcome home"
    })
})

app.get("/api/users",(req,res)=>{
    res.json(users)
})

app.get("/api/health", (req, res)=>{
    res.json({
        status:"OK",
        message:"Running"
    })
})

app.listen(PORT,()=>{
    console.log(`APP IS LISTENING TO ${PORT}`)
})