import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Layout from './pages/Admin-detail/Layout'
import Dashboard from './pages/Admin-detail/Dashboard'
import Addblog from './pages/Admin-detail/Addblog'
import Listblog from './pages/Admin-detail/Listblog'
import Comment from './pages/Admin-detail/Comment'
import Login from './components/Admin-detail/Login'
import { useAppContext } from './context/AppContext'

const App = () => {
  const { token } = useAppContext()

  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/blog/:id'  element={<Blog/>} />
        <Route path='/admin' element={token ? <Layout/> : <Login/>}>
          <Route index element={<Dashboard/>} />
          <Route path='addblog' element={<Addblog/>} />
          <Route path='listblog' element={<Listblog/>} />
          <Route path='comment' element={<Comment/>} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
