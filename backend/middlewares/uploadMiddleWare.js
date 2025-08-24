
import multer from "multer"


// configure storage
const storage = multer.diskStorage({
    destination : (req,file,next) =>{
        next(null,'uploads/')
    },
    filename:(req,file,next) =>{
        next(null,
            `${Date.now()}-${file.originalname}`
        );
    },
});


// File Filter
const fileFilter = (req,file,next)=>{
    const allowedTypes = ['image/jpeg','image/png','image/jpg']
    if(allowedTypes.includes(file.mimetype))
    {
        next(null,true);
    }
    else{
        null(new Error('Only .jpeg,.jpg and .png formats are allowed'),false);
    }
}


export const upload = multer({storage,fileFilter})
