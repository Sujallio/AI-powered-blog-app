import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

const navigate = useNavigate(null);

  return (
    <div className='flex justify-between items-center py-5 mx-8 sm:mx20 xl:mx-32'>
      <img onClick={()=> navigate('/')} src={assets.logo} alt="logo" className='w-32 sm:w-44' />
      <button onClick={()=> navigate('admin')} className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-blue-600 text-white px-10 py-2.5' > Login
        <img src={assets.arrow} alt="aroww" className='w-3 '/>
      </button>
    </div>
  )
}

export default Navbar
