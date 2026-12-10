import React from 'react'
import './CSS/Header.css'
import { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
const Header = () => {
  const {navigate} = useContext(StoreContext)
  return (
    <div className='flex justify-center bg-blue-200 relative'>
        <div className="header-img  flex justify-center items-center  w-full relative">
            <div className="flex flex-col items-center justify-center text-center text-white sticky z-3  w-full h-[70%] md:pl-15 md:py-2  md:h-64 md:w-[40%] ">
                <h3 className='text-3xl font-bold mb-3 lato-bold'> Your Favourite, Delicious Food, Delivered to You</h3>
                <p className='text-[15px] mb-3'>Your favorite meals from the best restaurants, delivered fresh to your doorstep. 
                </p>
                <button className='mt-2 px-3 py-2 text-black bg-white rounded hover:bg-amber-600 hover:text-white font-[500]'onClick={()=>navigate('/menu')}>Discover Dishes</button>
            </div>
          <div className="absolute bg-black h-full w-full opacity-[0.5] top-0 left-0"></div>

          </div>
       
    </div>
  )
    
}

export default Header