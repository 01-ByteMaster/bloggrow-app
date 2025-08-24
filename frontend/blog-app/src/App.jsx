import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import {Toaster} from "react-hot-toast"


{/* Blogs Route Path Routes Setup */}
import {BlogLandingPage} from "./pages/Blog/components/BlogLandingPage";
import {BlogPostView} from "./pages/Blog/components/BlogPostView";
import {SearchPosts} from "./pages/Blog/components/SearchPosts";
import {PostByTags} from "./pages/Blog/components/PostByTags";
import { PrivateRoute } from './routes/PrivateRoute';

{/* ADMIN ROUTES */}
import {AdminLogin} from "./pages/Admin/components/AdminLogin";
import { Dashboard } from './pages/Admin/components/Dashboard';
import { BlogPosts} from './pages/Admin/components/BlogPost';
import { BlogPostEditor } from './pages/Admin/components/BlogPostEditor';
import {Comments} from './pages/Admin/components/Comments'

function App() {
  return (
    <>
    <div>
      <Router>
        <Routes>
          {/* Default Routes for Blogs*/}
          <Route path="/" element={<BlogLandingPage/>}/>
          <Route path="/:slug" element={<BlogPostView/>}/>
          <Route path="/tag/:tagName" element={<PostByTags/>}/>
          <Route path="/search" element={<SearchPosts/>}/>

          {/* Default Routes for Admin*/}
          <Route element={<PrivateRoute allowedRoles = {["admin"]}/>}></Route>
          <Route path="/admin-login" element={<AdminLogin/>}/> 
          <Route path="/admin/dashboard" element={<Dashboard/>}></Route>
          <Route path="/admin/posts" element={<BlogPosts/>}></Route>

          {/* Blog Post CRUD */}
          <Route path="/admin/create" element={<BlogPostEditor/>}></Route>
          {/*Understand below component afterwards*/}
          <Route path="/admin/edit/:postSlug" element={<BlogPostEditor isEdit={true}/>}></Route> 
          <Route path="/admin/comments" element={<Comments/>}></Route>
          </Routes>
      </Router>
      <Toaster
      toastOptions={
        {
          className :"",
          style: {
            fontSize : "13px"
          }
        }
      }
      />
    </div>
    </>
  )
}

export default App
