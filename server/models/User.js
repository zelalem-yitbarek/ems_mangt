const mongoose = require('mongoose')

const userSchema=new mongoose.Schema({
    fullname:{type:String,require:true},
    phone:{type:String,require:true},
    password:{type:String,require:true},
    role:{type:String,default:"Visitor"}
})

const userModel=mongoose.model("user",userSchema)
module.exports=userModel