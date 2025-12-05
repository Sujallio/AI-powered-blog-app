import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { blogAPI } from '../../services/api';
import toast from 'react-hot-toast';

const AddBlog = () => {
  const [blogData, setBlogData] = useState({
    image: null,
    imageFile: null,
    title: '',
    subTitle: '',
    description: '',
    category: '',
    isPublished: false,
  });
  const [loading, setLoading] = useState(false);
  const { token } = useAppContext();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBlogData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBlogData((prev) => ({
        ...prev,
        image: URL.createObjectURL(file),
        imageFile: file,
      }));
    }
  };

  const handleSubmit = async () => {
    if (!blogData.title || !blogData.subTitle || !blogData.description || !blogData.category || !blogData.imageFile) {
      toast.error('Please fill all fields and upload an image');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('image', blogData.imageFile);
    formData.append('blog', JSON.stringify({
      title: blogData.title,
      subTitle: blogData.subTitle,
      description: blogData.description,
      category: blogData.category,
      isPublished: blogData.isPublished,
    }));

    const result = await blogAPI.addBlog(formData, token);
    if (result.success) {
      toast.success(result.message);
      setBlogData({
        image: null,
        imageFile: null,
        title: '',
        subTitle: '',
        description: '',
        category: '',
        isPublished: false,
      });
    } else {
      toast.error(result.message || 'Failed to add blog');
    }
    setLoading(false);
  };

  return (
    <div className='flex-1 p-4 md:p-10 bg-blue-50/50'>
      <div className='bg-white p-6 rounded shadow max-w-2xl mx-auto'>
        <h2 className='text-xl font-semibold mb-4'>Add New Blog</h2>

        {/* Upload Thumbnail */}
        <div className='mb-4'>
          <label className='block font-medium mb-1'>Upload Thumbnail</label>
          <input type='file' accept='image/*' onChange={handleImageUpload} className='mb-2' />
          {blogData.image && <img src={blogData.image} alt='Thumbnail Preview' className='w-32 h-20 object-cover rounded' />}
        </div>

        {/* Blog Title */}
        <div className='mb-4'>
          <label className='block font-medium mb-1'>Blog Title</label>
          <input
            type='text'
            name='title'
            placeholder='Type here'
            value={blogData.title}
            onChange={handleInputChange}
            className='w-full border px-3 py-2 rounded'
          />
        </div>

        {/* Sub Title */}
        <div className='mb-4'>
          <label className='block font-medium mb-1'>Sub Title</label>
          <input
            type='text'
            name='subTitle'
            placeholder='Type here'
            value={blogData.subTitle}
            onChange={handleInputChange}
            className='w-full border px-3 py-2 rounded'
          />
        </div>

        {/* Blog Description */}
        <div className='mb-4'>
          <label className='block font-medium mb-1'>Blog Description</label>
          <textarea
            name='description'
            placeholder='Write here...'
            value={blogData.description}
            onChange={handleInputChange}
            rows='6'
            className='w-full border px-3 py-2 rounded resize-none'
          ></textarea>
        </div>

        {/* Blog Category Dropdown */}
        <div className='mb-4'>
          <label className='block font-medium mb-1'>Blog Category</label>
          <select
            name='category'
            value={blogData.category}
            onChange={handleInputChange}
            className='w-full border px-3 py-2 rounded'
          >
            <option value=''>Select Category</option>
            <option value='Technology'>Technology</option>
            <option value='Startup'>Start Up</option>
            <option value='Lifestyle'>Lifestyle</option>
            <option value='Finance'>Finance</option>
          </select>
        </div>

        {/* Publish Now Checkbox */}
        <div className='mb-4 flex items-center gap-2'>
          <input
            type='checkbox'
            name='isPublished'
            checked={blogData.isPublished}
            onChange={handleInputChange}
          />
          <label>Publish Now</label>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded disabled:opacity-50'
        >
          {loading ? 'Adding...' : 'Add Blog'}
        </button>
      </div>
    </div>
  );
};

export default AddBlog;
