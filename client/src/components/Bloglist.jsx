import React, { useState, useEffect } from 'react'
import { blogCategories } from '../assets/assets'
import { motion } from "motion/react"
import Blogcard from './Blogcard'
import { blogAPI } from '../services/api'

const Bloglist = () => {

    const [menu, setMenu] = useState("All")
    const [blogs, setBlogs] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchBlogs = async () => {
            setLoading(true)
            const result = await blogAPI.getAllBlogs()
            if (result.success) {
                setBlogs(result.blogs)
            }
            setLoading(false)
        }
        fetchBlogs()
    }, [])

  return (
    <div>
      <div className='flex justify-center gap-4 sm:gap-8 my-10 relative'>
        {blogCategories.map((items)=>
        <div key={items} className='relative'>
            <button onClick={()=> setMenu(items)} className={`cursor-pointer text-gray-500 ${menu ===items && 'text-white px-4 pt-0.5'}`}>
                {items}
                {menu === items && (
                    <motion.div layoutId='underline'
                    transition={{type: 'spring', stiffness: 500, damping: 30}}
                    className='absolute left-0 right-0 top-0 h-7 -z-1 bg-primary rounded-full'></motion.div>
                )}
                
            </button>
        </div>
        )}
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40'>
        {loading ? (
          <p>Loading blogs...</p>
        ) : (
          blogs.filter((blog)=> menu === "All" ? true : blog.category === menu )
          .map((blog)=> <Blogcard key={blog._id} blog={blog}/>)
        )}
      </div>

    </div>
  )
}

export default Bloglist
