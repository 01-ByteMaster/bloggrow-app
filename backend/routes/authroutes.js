
import {registerUser,loginUser,getUserProfile} from "../controllers/authcontroller.js"
import {protect} from "../middlewares/authMiddleWare.js"
import { upload } from "../middlewares/uploadMiddleWare.js";

import { Router } from "express"

const router = Router();
router.post("/register",registerUser);  //Register User
router.post("/login",loginUser);         // Login User
router.get("/profile",protect,getUserProfile) // Get User Profile 

router.post("/upload-image",upload.single("image"),(req,res)=>{
    if(!req.file)
    {
        return res.status(400).json({
            message : "No file uploaded"
        });
    }

    // understand this
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
        req.file.filename
    }`;
    res.status(200).json({imageUrl})
})

export const authRoutes = router ;