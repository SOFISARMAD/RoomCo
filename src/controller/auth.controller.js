
const User = require("../models/users.models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// Registration controller
const register = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All required fields must be filled"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone
        });

        res.status(201).json({
            message: "User registered successfully",
            userId: user._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed"
        });
    }
};


// Login controller

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            
        );

        res.cookie("token", token, {
            httpOnly: true
        });

        res.status(200).json({
            message: "Login successful"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Login failed",
        });
    }
};

//Logout controller


const logout = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true
    });

    res.status(200).json({
        message: "Logout successful"
    });
};



module.exports = { register, login, logout };

