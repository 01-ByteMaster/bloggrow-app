
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import prisma from "../config/db.js"
dotenv.config({ path: './env' })



// Generate JWT Token
const generateToken = (userId) => {
    return jwt.sign({
        id: userId
    }, process.env.JWT_SECRET, { expiresIn: "7d" })
}


// At what phase now we are ?
// @desc Register a new user
// @route POST/api/auth/register
// @access Public
// prisma automaticcaly build objects

const registerUser = async (req, res) => {
    try {
        const { name, email, password, profileImageUrl, bio, adminAccessToken } = req.body;

        // checking if user exits
        const userExits = await prisma.user.findUnique(
            {
                where: { email }
            }
        )

        if (userExits) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // hash password
        const encryption = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, encryption);


        // Determine user role : Admin if correct token is provided, otherwise Member
        let role = "member"; // default
        if (adminAccessToken && adminAccessToken === process.env.ADMIN_ACCESS_TOKEN) {
            role = "admin";
        }


        // Register  or create a new user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                profileImageUrl,
                bio,
                role
            }
        });


        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            profileImageUrl: user.profileImageUrl,
            bio: user.bio,
            role,
            token: generateToken(user.id),
        });
    } catch (error) {
        res.status(500).json(
            {
                message: "Server Error",
                error: error.message
            }
        )
    }
    const user = req.body;
}


// @desc Login a new user
// @route POST/api/auth/login
// @access Public

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await prisma.user.findUnique({
            where: {
                email: email,
            }
        })

        // Agar user khali means null value aaya to ye bhejo
        if (!user) {
            return res.status(500).json({
                message: "Invalid email or password"
            })
        }

        // Check karo - Compare password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(500).json({
                message: "Invalid email or password"
            })
        }


        // Return user data with jwt
        res.json({
            _id: user.id,
            name: user.name,
            email: user.email,
            profileImageUrl: user.profileImageUrl,
            bio: user.bio,
            role: user.role,
            token: generateToken(user.id),
        })

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message,
        })
    }
};

// @desc get user profile
// @route GET/api/auth/profile
// @access Privte (Requires JWT)

const getUserProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: req.user.id,
            },
            select: {
                id: true,
                name: true,
                email: true,
                profileImageUrl: true,
                bio: true,
                role: true,
            }
        })

        if(!user)
        {
            return res.status(404).json({
                message : "Server Error", 
                error : error.message
            })
        }
        res.json(user);
    }catch(error){
        res.status(500).json({
            message : "Server Error" ,
            error : error.message
        })
    }
};

export { registerUser, loginUser, getUserProfile }