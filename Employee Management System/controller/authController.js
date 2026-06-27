const jwt = require('jsonwebtoken');
const User = require('../models/user');

//registering JWT in this file
const signToken = (id) => 
    jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRES_IN
    })

//Register API
const register = async(req,res) => {
    try{
        const {name,email,password,role} = req.body;

         //validating the data before saving
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:'Please provide all required fields'
            })
        }
        //checking if the email already exists into DB or not
        const existingUser = await User.findOne({email})
        if(existingUser){
             return res.status(400).json({
                success:false,
                message:'This Email is already taken!'
            })
        }
        //else create the user
        const user = await User.create({name,email,password,role})
        //also generating the token parallel
        const token = signToken(user._id)

        res.status(201).json({
            success:true,
            message:'User created successfully!',
            token
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Something went wrong!'
        })
    }
}
//Login API
const login = async(req,res) => {
    try{
        const {email, password, role} = req.body;

        // Validating data
        if(!email || !password || !role){
            return res.status(400).json({
                success:false,
                message:'Please provide email, password and role'
            })
        }

        // Check user
        const user = await User.findOne({email}).select('+password');
        if(!user){
             return res.status(401).json({
                success:false,
                message:'Invalid credentials'
            })
        }

        // Check role
        if(user.role !== role){
            return res.status(401).json({
                success:false,
                message:`Please login from the correct portal. You are registered as ${user.role}.`
            })
        }

        // Match password
        const isMatch = await user.matchPassword(password);
        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:'Invalid credentials'
            })
        }

        const token = signToken(user._id);

        res.status(200).json({
            success:true,
            message:'Logged in successfully!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Something went wrong!'
        })
    }
}

module.exports = { register, login };