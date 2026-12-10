import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets.js'
import { NavLink} from 'react-router-dom'
import './CSS/Navbar.css'
import { StoreContext } from '../context/StoreContext.jsx'
import { RiAccountCircleFill } from "react-icons/ri";
import { MdOutlineShoppingBag } from "react-icons/md";
import { MdOutlineLogout } from "react-icons/md";
import { MdMenu } from "react-icons/md";
const Navbar = () => {
  
  const {cartData, token, navigate} = useContext(StoreContext);

  const [show, setShow] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  const totalCount = Object.values(cartData).reduce((sum, quantity)=> sum + quantity,0)
  
  const handleCart = () => {
    navigate('/cart')
  }
  
  const logout = () =>{
    localStorage.removeItem('token');
    setToken('')
    navigate('/')
  }
  
  const handleSearch=()=>{
    setShowSearch(!showSearch);
    if(showSearch){
      navigate('/search');
    }else{
      navigate('/');
    }
  }
  return (
    <>
    <div className=" flex justify-around items-center p-2 sticky z-50 bg-white w-full">
        <img className="w-32"  src={assets.logo} alt="" />
        <ul className="hidden flex flex-col md:flex md:flex-row md:justify-evenly md:w-100">
         <NavLink className={({isActive})=> `pb-1 ${isActive ? 'border-b-2 border-amber-600' : ''}`} to='/'>Home</NavLink>
         <NavLink className={({isActive})=> `pb-1 ${isActive ? 'border-b-2 border-amber-600' : ''}`} to='/menu'>Menu</NavLink>
         <NavLink className={({isActive})=> `pb-1 ${isActive ? 'border-b-2 border-amber-600' : ''}`} to='/contact'>Contact us</NavLink>
        </ul>
        <div className="flex justify-evenly items-center sm:w-50 relative gap-19">
          <img className="h-6 cursor-pointer" src={assets.search} alt=""  onClick={handleSearch} />
          <img className="h-7 absolute  " src={assets.cart} alt=""  onClick={handleCart} />
          
          <div className="absolute bg-amber-600 h-[15px] w-[15px] rounded-full left-[52%] top-0 text-white text-[13px] flex justify-center items-center">
            {totalCount}
          </div>
          
            { 
            !token ?
            <button className='px-3 md:px-2 py-1 border border-amber-600  rounded-[20px] hover:bg-amber-600 hover:text-white font-[500]' onClick={()=>navigate('/login')}>Login</button>
            : <div className=" relative">
              <div className="text-[30px]" onClick={()=>setShow(!show)}  ><RiAccountCircleFill /> </div> 
              <div className={`absolute right-0  bg-white w-30 right-[0px] top-14 py-1 px-2 ${show ? 'block' : 'hidden'}`}>
                <div className="flex items-center mb-1 mt-1 ">
                  <MdOutlineShoppingBag className='text-[25px] cursor-pointer'/>
                  <label htmlFor="" className='text-[18px] cursor-pointer'onClick={()=>navigate('/order')} >Orders</label>
                </div>
                <hr />
                <div className="flex items-center mb-1 mt-1">
                  <MdOutlineLogout className='text-[25px]' />
                  <label htmlFor="" className='text-[18px] active:bg-red-400 cursor-pointer' onClick={()=>logout()}>Logout</label>
                </div>
              </div>
            </div>
          }
        </div>
        <div className='text-[25px] md:hidden '>
          <MdMenu/>
        </div>
    </div>
    </>
  )
}

export default Navbar