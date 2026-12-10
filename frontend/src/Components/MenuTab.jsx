import React from 'react'
import { bestFood } from '../assets/assets'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const MenuTab = ({image, onClick, isActive}) => {
   
  return (
    <div>
      <div className={`h-22 w-22 md:w-30 md:h-30 overflow-hidden rounded-full flex justify-center items-center mb-6 ${isActive ? 'border-3 border-amber-600 transform duration-300' : ''}`} onClick={onClick}>
        <img className='h-[100%] w-[100%] object-cover rounded-full' src={image}  alt="" />
      </div>
    </div>
  )
}

export default MenuTab;