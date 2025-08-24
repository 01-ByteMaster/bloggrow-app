import { Router } from "express"
const router = Router();

import {
  createPost,
  updatePost,
  deletePost,
  getAllPosts,
  getPostBySlug,
  getPostsByTag,
  searchPosts,
  incrementView,
  likePost,
  getTopPosts,
} from "../controllers/blogPostController.js"

import {protect} from "../middlewares/authMiddleWare.js"


// Admin - only middleware 
const adminOnly = (req,res,next) =>{
  if(req.user && req.user.role == 'admin')
  {
    next()
  }else{
    res.status(403).json(
      {
        message : "Admin access only"
      }
    );
  }
}

router.post('/',protect,adminOnly,createPost);
router.get('/',getAllPosts);
router.get('/slug/:slug',getPostBySlug);
router.put('/:id',protect,adminOnly,updatePost);
router.delete('/:id',protect,adminOnly,updatePost);
router.get("/tag/:tag",getPostsByTag)
router.get("/search",searchPosts);
router.post("/:id/view",incrementView);
router.post("/:id/like",protect,likePost);
router.get("trending",getTopPosts)

export const blogPostroutes = router ;