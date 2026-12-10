import React, { useState } from 'react'
import { Routes, Route} from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import PlaceOrder from './Pages/PlaceOrder'
import Login from './Components/Login'
import Footer from './Components/Footer'
import Menu from './Pages/Menu'
import Order from './Pages/Order'
import Contact from './Pages/Contact'
import {ToastContainer } from 'react-toastify'
import VerifyOrder from './Pages/VerifyOrder'
import Search from './Pages/Search'
const App = () => {
  const [isLogin, setIsLogin] = useState(false)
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
    
       <Navbar />
       <div className=" flex flex-col flex-1 min-h-screen">
         <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/login' element={<Login />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/placeOrder' element={<PlaceOrder />} />
          <Route path='/order' element={<Order />} />
          <Route path='/verify' element={<VerifyOrder />} />
          <Route path='/search' element={<Search />} />
          <Route path='/contact' element={<Contact />} />
         </Routes> 
       </div>
        <Footer />
     
      
    </>
  )
}

export default App