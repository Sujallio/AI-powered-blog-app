import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { setToken, navigate } = useAppContext()

  const handleSubmit = async (e) =>{
    e.preventDefault()
    setLoading(true)
    
    const result = await adminAPI.login(email, password)
    
    if (result.success) {
      setToken(result.token)
      toast.success('Login successful')
      navigate('/admin')
    } else {
      toast.error(result.message || 'Login failed')
    }
    
    setLoading(false)
  }

  return (
    <div className='flex items-center justify-center h-screen'>
      <div className='w-full max-w-sm p-6 border border-primary/30 rounded-lg'>
        <div className='flex flex-col items-center justify-center'>
          <div className='w-full p-6 text-center'>
            <h1 className='text-3xl font-bold'>Admin <span className='text-primary'>Login</span></h1>
            <p className='font-light text-sm'>Enter your credentials to access the admin panel</p>
          </div>
          <form className='mt-6 w-full sm:max-w-md text-gray-600' onSubmit={handleSubmit}>
            <div className='flex flex-col mb-4'>
              <label>Email</label>
              <input onChange={e=> setEmail(e.target.value)} value={email}
               className='border-b-2 border-gray-400 p-2 outline-none' type="email" required placeholder='Your email ID'/>
            </div>
            <div className='flex flex-col mb-6'>
              <label>Password</label>
              <input onChange={e=> setPassword(e.target.value)} value={password}
               className='border-b-2 border-gray-400 p-2 outline-none' type="password" required placeholder='Your Password'/>
            </div>
            <button type='submit' disabled={loading} className='w-full py-3 font-medium bg-primary text-white rounded cursor-pointer hover:bg-primary/90 disabled:opacity-50'>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
