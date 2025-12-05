const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const blogAPI = {
  // Get all blogs
  getAllBlogs: async () => {
    try {
      const response = await fetch(`${API_URL}/blog/all`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching blogs:', error);
      return { success: false, message: error.message };
    }
  },

  // Get single blog by ID
  getBlogById: async (id) => {
    try {
      const response = await fetch(`${API_URL}/blog/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching blog:', error);
      return { success: false, message: error.message };
    }
  },

  // Add new blog (admin only)
  addBlog: async (formData, token) => {
    try {
      const response = await fetch(`${API_URL}/blog/add`, {
        method: 'POST',
        headers: {
          'Authorization': token,
        },
        body: formData,
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error adding blog:', error);
      return { success: false, message: error.message };
    }
  },

  // Get blog comments
  getComments: async (blogId) => {
    try {
      const response = await fetch(`${API_URL}/blog/comments/${blogId}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching comments:', error);
      return { success: false, message: error.message };
    }
  },

  // Add comment (user can add without login for now)
  addComment: async (blogId, comment) => {
    try {
      const response = await fetch(`${API_URL}/blog/comment/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          blogId,
          ...comment,
        }),
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error adding comment:', error);
      return { success: false, message: error.message };
    }
  },
};

export const adminAPI = {
  // Admin login
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
      }
      return data;
    } catch (error) {
      console.error('Error logging in:', error);
      return { success: false, message: error.message };
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
  },

  // Delete blog
  deleteBlog: async (blogId, token) => {
    try {
      const response = await fetch(`${API_URL}/blog/${blogId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': token,
        },
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error deleting blog:', error);
      return { success: false, message: error.message };
    }
  },

  // Get all comments (admin)
  getAllComments: async (token) => {
    try {
      const response = await fetch(`${API_URL}/blog/comments/all`, {
        headers: {
          'Authorization': token,
        },
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching comments:', error);
      return { success: false, message: error.message };
    }
  },
};
