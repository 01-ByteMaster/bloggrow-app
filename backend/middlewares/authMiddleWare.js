
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

// MiddleWare to Protect Routes
export const protect = async (req,res,next) =>{
    try{
        let token = req.headers.authorization;
        if (token && token.startswith("Bearer"))
        {
            token = token.split("")[1]; // Extract token
            const decoded = jwt.verify(token,process.env.JWT_SECRET)
            req.user = await prisma.user.findUnique(
                {
                    where:{ id: decoded.id},
                    select :{
                        id: true,
                        email: true,
                        name:true,
                        
                        // what are the options we want
                    }
                }
            )
            
            if (!req.user) {
                return res.status(401).json({ message: "User not found" });
            }

      next();
        }
        else
        {
            res.status(401).json({
                message:"Not Authorized, no token"
            })
        }
    }catch(error)
    {
        res.status(401).json({
            message : "Token Failed",
            error:error.message,
        });
    }
};


// If a token is valid but the user record has been deleted from the database, what response will this middleware send back?