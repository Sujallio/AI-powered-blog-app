import express from "express";
import { addBlog, getAllBlogs, getBlogById, deleteBlog, updateBlog } from "../controller/Blogcontroler.js";
import upload from "../middleware/multer.js";
import auth from "../middleware/auth.js";

const blogRouter = express.Router();

// Public routes
blogRouter.get("/all", getAllBlogs);
blogRouter.get("/:id", getBlogById);

// Admin routes (protected)
blogRouter.post("/add", upload.single('image'), auth, addBlog);
blogRouter.delete("/:id", auth, deleteBlog);
blogRouter.put("/:id", upload.single('image'), auth, updateBlog);

export default blogRouter;