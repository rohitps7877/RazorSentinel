import User from "../models/User.js";

// Create user
const createUser = async (req, res) => {
    try {
        const {
            userId,
            name,
            email,
            password
        } = req.body;

        if (!userId || !name || !email) {
            return res.status(400).json({
                success: false,
                message: "Please provide userId, name and email"
            });
        }

        const existingUser = await User.findOne({ userId });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const user = await User.create({
            userId,
            name,
            email,
            password
        });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// Get all users
const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            users
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// Get one user
const getUserById = async (req, res) => {
    try {
        const user = await User.findOne({
            userId: req.params.userId
        }).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


export {
    createUser,
    getUsers,
    getUserById
};