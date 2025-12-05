import React, { useState, useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const Comment = () => {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const { token } = useAppContext()

  useEffect(() => {
    fetchComments()
  }, [])

  const fetchComments = async () => {
    setLoading(true)
    try {
      // Fetch all comments from assets for now
      const { comments_data } = await import('../../assets/assets')
      setComments(comments_data)
    } catch (error) {
      toast.error('Failed to load comments')
    }
    setLoading(false)
  }

  const handleDeleteComment = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this comment?")
    if (confirmed) {
      setComments(comments.filter(comment => comment._id !== id))
      toast.success('Comment deleted')
    }
  }

  const handleApproveComment = (id) => {
    setComments(comments.map(comment => 
      comment._id === id ? {...comment, isApproved: true} : comment
    ))
    toast.success('Comment approved')
  }

  return (
    <div className='flex-1 p-4 md:p-10 bg-blue-50/50'>
      <h2 className='text-2xl font-semibold mb-4'>Pending Comments</h2>

      {loading ? (
        <p>Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className='text-gray-600'>No comments found</p>
      ) : (
        <div className='space-y-4'>
          {comments.map((comment) => (
            <div key={comment._id} className='bg-white p-4 rounded shadow'>
              <div className='flex justify-between items-start mb-2'>
                <div>
                  <h3 className='font-semibold text-gray-800'>{comment.name}</h3>
                  <p className='text-sm text-gray-600'>{comment.blog?.title || 'Blog'}</p>
                </div>
                <span className={`px-3 py-1 rounded text-sm ${comment.isApproved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {comment.isApproved ? 'Approved' : 'Pending'}
                </span>
              </div>
              <p className='text-gray-700 mb-3'>{comment.content}</p>
              <div className='flex gap-2'>
                {!comment.isApproved && (
                  <button
                    onClick={() => handleApproveComment(comment._id)}
                    className='px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700'
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() => handleDeleteComment(comment._id)}
                  className='px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700'
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Comment
