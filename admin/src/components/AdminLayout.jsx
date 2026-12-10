import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaFirstOrder } from "react-icons/fa";
import { RiAddCircleLine } from "react-icons/ri";
import { FaListUl } from "react-icons/fa";
const AdminLayout = ({children}) => {
  return (
    <>
    <div className="h-[100vh] w-[100vw]  flex flex-col">
       <div className="flex justify-between items-center px-20 py-2 border-b border-gray-400">
        <div className="h-[70px] ">
            <img src="./logo.png" alt="" className="w-25" />
            <h5 className="font-[500]">Admin Panel</h5>
        </div>
        
       </div>
       <div className=" h-full w-full flex">
          <div className="w-[280px] h-full  px-3 py-8 text-xl font-[500] border-r border-gray-400">
            <ul className="flex gap-6 w-[100%]  flex-col">
                <li><NavLink className={({isActive})=>`w-[100%] px-4 py-2  rounded flex items-center  gap-3  ${isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-600/30'}`} to='/'><RiAddCircleLine />Add Items</NavLink></li>
                <li><NavLink className={({isActive})=>`w-[100%] px-4 py-2  rounded flex items-center  gap-3  ${isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-600/30'}`} to='/list'><FaListUl />List Items</NavLink></li>
                <li><NavLink className={({isActive})=>`w-[100%] px-4 py-2  rounded flex items-center  gap-3  ${isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-600/30'}`} to='/orders'><FaFirstOrder />Orders</NavLink></li>
            </ul>
          </div>
          <div className="overflow-scroll w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
           {children}
         </div>
       </div>
       
    </div>
    </>
  )
}

export default AdminLayout