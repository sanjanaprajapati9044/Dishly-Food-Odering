import React from 'react'
import { Routes, Route} from 'react-router-dom'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import {ToastContainer} from 'react-toastify'
import AdminLayout from './components/AdminLayout'
const App = () => {
  return (
    <>
    <ToastContainer
    position="top-right"
    autoClose={5000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={false}
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="light"
    
   />
    <Routes>
      
      <Route path='/' element={<Add/>} />
      <Route path='/list' element={<List/>} />
      <Route path='/orders' element={<Orders/>} />
    </Routes>
    </>
  )
}

export default App