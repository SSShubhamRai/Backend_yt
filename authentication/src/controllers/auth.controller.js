const userModel=require("../models/user.model")
const jwt=require('jsonwebtoken')

async function registerUser(req,res){
    const {username,email,password}=req.body;

    const isUserAlreadyExists=await userModel.findOne({
        email
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message:"user Already exists"
        })
    }

    const user=await userModel.create({
        username,email,password
    })
    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)
    
    res.cookie("token",token,{
        httpOnly:true,
        secure:false,
        maxAge:24*60*60*1000
    })
    
    res.status(201).json({
        message:"user registered successfully",
        user,
        token
    })

}

module.exports={registerUser}