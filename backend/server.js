
import dotenv from 'dotenv'
import express from "express"
import cors from "cors"
import prisma from "./config/db.js"

//Files Setup
import path from "path"
import { fileURLToPath } from "url";

// Recreate __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// configurations
dotenv.config({ path: './env' })
const app = express() ;


// Routes section 
import {authRoutes} from "./routes/authroutes.js"
import {blogPostRoutes} from "./routes/blogPostRoutes.js"
// import {commentRoutes} from "./routes/commentRoutes.js"
// import {dashboardRoutes} from "./routes/dashboardRoutes.js"
// import {aiRoutes} from "./routes/airoutes.js" 

// configuration setup
app.use(
    cors({
        origin: "*",
        method: ["GET","POST","PUT","DELETE"],
        allowedHeaders : ["Content-type","Authorization"]
    })
)

// connect database



// MiddleWare 
app.use(express.json());


//Routes
app.use("/api/auth",authRoutes)
app.use("/api/posts",blogPostRoutes)
// app.use("/api/comments",commentRoutes)
// app.use("/api/dashboard-summary",dashboardRoutes)
// app.use("/api/ai",aiRoutes)

// Serve Uploads Folder
app.use("/uploads",express.static(path.join(__dirname,"uploads"),{}));

// Start the server 
const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`Server running on port : ${PORT}`);
})