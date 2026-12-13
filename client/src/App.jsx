import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth' 
import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserdata } from './redux/userSlice.js'
import InterviewPage from './pages/InterviewPage'
import InterviewHistory from './pages/InterviewHistory'
import Pricing from './pages/Pricing'
import InterviewReport from './pages/InterviewReport'
// export const serverUrl = import.meta.env.DEV
//   ? "http://localhost:8000"
//   : "https://preppilot-ai-mdp7.onrender.com"

export const serverUrl = "https://preppilot-ai-mdp7.onrender.com"
    
function App() {
  const dispatch = useDispatch()
  useEffect (() => {
    const getUser = async () => {
      try {
        const result = await axios.get(serverUrl + "/api/user/current-user", {withCredentials:true})
        dispatch(setUserdata(result.data))
        
      } catch (error) {
        console.log(error);
        dispatch(setUserdata(null))
      }
    }

    getUser()
  }, [dispatch]) 
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/auth' element={<Auth />} />
      <Route path='/interview' element={<InterviewPage/>} />
      <Route path='/history' element={<InterviewHistory/>} />
      <Route path='/pricing' element={<Pricing/>} />
       <Route path='/report/:id' element={<InterviewReport/>}/>
    </Routes>
  )
}

export default App
