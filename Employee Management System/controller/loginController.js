const Login = require('../models/Login');
const User = require('../models/user');
const jwt = require('jsonwebtoken');

const signToken = (id) => 
    jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });

const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email, password and role'
            });
        }

        // Check user
        const user = await User.findOne({email}).select('+password');
        if (!user) {
             return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check role
        if (user.role !== role) {
            return res.status(401).json({
                success: false,
                message: `Please login from the correct portal. You are registered as ${user.role}.`
            });
        }

        // Match password
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Save the login attempt to the Login model as an audit log
        await Login.create({ email, password, role });

        const token = signToken(user._id);

        res.status(200).json({
            success: true,
            message: 'Logged in successfully!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error in Login Controller',
            error: error.message
        });
    }
};

module.exports = { loginUser };
