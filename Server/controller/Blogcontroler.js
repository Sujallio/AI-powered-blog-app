import { json } from "express"
import blog from "../models/blog.js"
import fs from 'fs'
import imagekit from "../configs/imagekit.js";


export const addBlog = async (req, res) => {
    try{
        const {title, subTitle, description, category, isPublished } = JSON.parse(req.body.blog);
        const imageFile = req.file;

        //check if all fields are present 
        if(!title || !subTitle || !description || !imageFile){
            return res.json({success: false, message:"missing required fields"})
        }

        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: "/Blogs"
        })

        const optimizeImageURL = imagekit.url({
            path: response.filePath,
            transformation: [
                {
                    quality:'auto'
                },
                {
                    format: 'webp'
                },
                {
                    width: '1280' 
                }
            ]
        });

        const image = optimizeImageURL;
        await blog.create({title, subTitle, description, category, image, isPublished: isPublished === 'true'})

        res.json({success: true, message:"Blog added successfully"})
    } catch(error){
         res.json({success: false, message:error.message})
    }
}

// Get all blogs
export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await blog.find({isPublished: true}).sort({createdAt: -1});
        res.json({success: true, blogs});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

// Get blog by ID
export const getBlogById = async (req, res) => {
    try {
        const {id} = req.params;
        const blogData = await blog.findById(id);
        if (!blogData) {
            return res.json({success: false, message: "Blog not found"});
        }
        res.json({success: true, blog: blogData});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

// Delete blog
export const deleteBlog = async (req, res) => {
    try {
        const {id} = req.params;
        await blog.findByIdAndDelete(id);
        res.json({success: true, message: "Blog deleted successfully"});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

// Update blog
export const updateBlog = async (req, res) => {
    try {
        const {id} = req.params;
        const {title, subTitle, description, category, isPublished} = req.body;
        
        const updateData = {title, subTitle, description, category, isPublished};
        
        // Handle image update if provided
        if (req.file) {
            const fileBuffer = fs.readFileSync(req.file.path);
            const response = await imagekit.upload({
                file: fileBuffer,
                fileName: req.file.originalname,
                folder: "/Blogs"
            });
            
            updateData.image = imagekit.url({
                path: response.filePath,
                transformation: [
                    {quality:'auto'},
                    {format: 'webp'},
                    {width: '1280'}
                ]
            });
        }
        
        await blog.findByIdAndUpdate(id, updateData);
        res.json({success: true, message: "Blog updated successfully"});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}