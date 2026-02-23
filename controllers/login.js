import asyncHandler from "../utils/asynchandler.js";
import Joi from "joi";
import Employee from "../models/emp.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const loginSchema = Joi.object({
    email: Joi.string().required().email(),
    password: Joi.string().required().min(6).max(30)
})

const login = asyncHandler(async (req, res) => {
     
    if(req.body == undefined){
        return res.status(400).json({error: "Please enter all the fields"});
    }
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) {
            return res.status(400).json({error: error.details[0].message});
        }
        let findExistingUser;
        try {
             findExistingUser = await Employee.findOne({where: {email: req.body?.email}});
        } catch (error) {
            return res.status(500).json({success:false, message: error.message});
        }
        if(!findExistingUser){
            return res.status(400).json({error: "User does not exist"});
        }
        const isMatch = await bcrypt.compare(req.body.password, findExistingUser.password);
        if (!isMatch) {
            return res.status(400).json({success:false,error: "Invalid credentials"});
        }
        const token = jwt.sign({id: findExistingUser.id, email: findExistingUser.email}, process.env.JWT_SECRET_KEY);
        res.status(200).cookie("authToken", token,{
            httpOnly: true,
            secure: true,
            path:"/",
            samesite: "none",
            expires: new Date((Date.now() + 24 * 60 * 60 * 1000) *3)
    
        }).json({success:true, message: "Login successful"});
    } catch (error) {
        return res.status(500).json({error: error.message});
    }
})

export default login;