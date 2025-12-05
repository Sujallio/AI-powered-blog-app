import React, { useState, useEffect } from 'react';
import { blogAPI } from '../../services/api';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAppContext();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    const result = await blogAPI.getAllBlogs();
    if (result.success) {
      setBlogs(result.blogs);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this blog?");
    if (confirmed) {
      const result = await blogAPI.deleteBlog(id, token);
      if (result.success) {
        toast.success('Blog deleted successfully');
        setBlogs(blogs.filter((blog) => blog._id !== id));
      } else {
        toast.error(result.message || 'Failed to delete blog');
      }
    }
  };

  return (
    <div className='flex-1 p-4 md:p-10 bg-blue-50/50'>
      <h2 className='text-2xl font-semibold mb-4'>All Blogs</h2>

      {loading ? (
        <p>Loading blogs...</p>
      ) : (
        <table className='w-full text-left border-collapse'>
          <thead>
            <tr className='bg-gray-200'>
              <th className='p-2 border'>Image</th>
              <th className='p-2 border'>Title</th>
              <th className='p-2 border'>Category</th>
              <th className='p-2 border'>Status</th>
              <th className='p-2 border'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((blog) => (
              <tr key={blog._id} className='bg-white border-b hover:bg-gray-100'>
                <td className='p-2 border'>
                  <img src={blog.image} alt={blog.title} className='w-24 h-16 object-cover rounded' />
                </td>
                <td className='p-2 border'>{blog.title}</td>
                <td className='p-2 border'>{blog.category}</td>
                <td className='p-2 border'>
                  {blog.isPublished ? (
                    <span className='text-green-600'>Published</span>
                  ) : (
                    <span className='text-yellow-600'>Draft</span>
                  )}
                </td>
                <td className='p-2 border'>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className='text-red-600 hover:underline'
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BlogList;
