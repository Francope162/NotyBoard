import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = express.Router();

//Register
router.post('/register', async (req,res) =>{
    const {username, email, password} = req.body;
    
    try{
        if(!username || !email || !password){
            return res.status(400).json({message: "Please fill all the fields"})
        }

        const userExists = await User.findOne({email});
        if(userExists) {
            return res.status(400).json({message: "User already exists"})
        }

        const user = await User.create({username, email, password});
        const token = generateToken(user._id);
        res.status(201).json({
            id: user._id,
            username: user.username,
            email: user.email,
            token,
        })
    }
    catch(err){
        console.log("--- ERROR DETECTADO ---");
    console.log(err); // Esto imprimirá el error rojo en tu terminal de VS Code
    res.status(500).json({message: "Server error", details: err.message});
    }
});

//Login

router.post('/login', async (req,res) =>{
    const {email,password} = req.body;

    try{
        const user = await User.findone({email});
        if (!user || !(await user.matchPassword(password))){
            res.status(401).json({message: "Invalid credentials"})
        }
        res.json({
            id : user._id,
            username : user.username,
            email: user.email,
        });
    }
    catch(err){
        res.status(500).json({message: "Server error"});
    }
});

//Me
router.get('/me', async (req,res) => {
    res.status(200).json(req.user)
})

//Genera JWT
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "30d"});
}

export default router;