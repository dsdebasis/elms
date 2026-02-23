import asyncHandler from "../utils/asynchandler.js"
import Joi from "joi"

import Employee from "../models/emp.model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const registerSchema = Joi.object({
    fullName: Joi.string().required().min(4).max(50),
    email: Joi.string().required().email(),
    password: Joi.string().required().min(6).max(30)
})

const register = asyncHandler(async (req, res) => {
   try {
     // const {fullName, email, password} = req.body;
   if(req.body == undefined){
    return res.status(400).json({error: "Please enter all the fields"});
   }
    const { error } = registerSchema.validate(req.body);
    if (error) {
        return res.status(400).json({error: error.details[0].message});
    }
    let findExistingUser;
    try {
         findExistingUser = await Employee.findOne({where: {email: req.body?.email}});
    } catch (error) {
        
    }
    if(findExistingUser){
        return res.status(400).json({error: "User already exists"});
    }
    
   const HashedPassword = await bcrypt.hash(req.body.password, 10);

   let newUser
  
 

   try {
   newUser =   await Employee.create({
        name: req.body.fullName,
        email: req.body.email,
        password: HashedPassword,
        leaveBalance: 4
    })
    console.log(newUser)
   } catch (error) {
    return res.status(400).json({
        success: false,error: error.message});
   }

   const jwtToken = jwt.sign({email: req.body.email,name: req.body.fullName,id: newUser?.id}, process.env.JWT_SECRET_KEY,{
    expiresIn:"3d"
   });

   return  res.status(201).cookie('authToken',jwtToken,{
    path:"/",
    expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    sameSite: "none",
    secure: true
   }).json({success:true,
        message:"User registered successfully",
    });
   } catch (error) {
    return res.status(400).json({error: error.message});
   }
})

export default register