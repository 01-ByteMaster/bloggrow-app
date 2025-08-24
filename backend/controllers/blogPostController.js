
import prisma from "../config/db.js"


// @desc Create a new Blog Post
// @route POST/api/posts
// @access Private(Admin Only)

const createPost = async (req,res) =>{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Failed to create post",
            error : error.message
        });
    }
}


// @desc Update an existing blog Post
// @route PUT/api/posts/:id
// @access Private {Author or Admin}

const updatePost = async (req,res) =>
{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
}

// @desc Delete a Blog Post
// @route DELETE /api/posts/:id
// @access Private {Autor or Admin}

const deletePost = async (req,res) =>{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
};


// @desc Get blog posts by status {all,published,or,draft} and include counts
// @route GET /api/posts?status=published|draft|all&page = 1
// @access Public
const getAllPosts = async (req,res) =>{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
};

// @desc Get  posts by slug
// @route GET /api/posts/:slug
// @access Public 
const getPostBySlug = async (req,res) =>{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
};

// @desc Get  posts by tag
// @route GET /api/posts/tag/:tag
// @access Public 
const getPostsbyTag = async (req,res) =>{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
};

// @desc Search posts by title or content
// @route GET /api/posts/search?q=keyword
// @access Public 
const searchPosts = async (req,res) => {
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
}


// @desc Increment post view count 
// @route PUT/api/posts/:id/view
// @access Public 

const incrementView = async (req,res) =>{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
}

// @desc Like a post
// @route PUT/api/posts/:id/like
// @access Public 
const likePost = async (req,res) =>{
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
}

//@desc Get all posts of loggged-in user
// @route GET/api/posts/trending
// @access Private

const getTopPosts = async (req,res) => {
    try {
        
    } catch (error) {
        res.status(500).json({
            message : "Server Error",
            error : error.message
        });
    }
}


export {createPost,updatePost,deletePost,getAllPosts,getTopPosts,incrementView,getPostBySlug,getPostsbyTag,likePost,searchPosts}