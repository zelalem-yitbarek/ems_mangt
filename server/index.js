const express =require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bcrypt= require('bcrypt')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')
const userModel=require('../server/models/User')

const app=express()
app.use(express.json())
app.use(cors({
    origin:["http://localhost:3000"],
    methods:["GET","POST"],
    credentials:true
}))
app.use(cookieParser())

app.post('/register',(req,res)=>{
    const{fullname,phone,password}=req.body
    bcrypt.hash(password,10)
    .then(hash=>{
        userModel.create({fullname,phone,password:hash})
        .then(user=>res.json("Success"))
        .catch(err=>res.json(err))
    }).catch(err=>res.json(err))
})

app.post('/login',(req,res)=>{
    const{phone,password}=req.body
    userModel.findOne({phone:phone})
    .then(user=>{
        if(user){
            bcrypt.compare(password,user.password,(err,response)=>{
                if(response){
                    const token = jwt.sign({phone:user.phone,role:user.role},
                        "jwt secret key",{expiresIn:'1d'})
                        res.cookie("token",token)
                        return res.json("Success")
                }else{
                    return res.json("Password is incorrect")
                }
            })
        }
    })
})

mongoose.connect('mongodb://127.0.0.1:27017/employee')

app.listen(3001,()=>{
    console.log("Server is running")
})