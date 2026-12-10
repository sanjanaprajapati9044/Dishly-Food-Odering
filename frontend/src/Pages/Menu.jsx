import React, { useEffect, useEffectEvent, useState } from 'react'
import BestOptions from '../Components/BestOptions'
import MenuTab from '../Components/MenuTab.jsx'
import {menu, assets} from '../assets/assets.js'
import FoodItems from '../Components/FoodItems.jsx'
import { useContext } from 'react'
import { StoreContext } from '../context/StoreContext.jsx'

const Menu = () => {
  const {food_list} = useContext(StoreContext)
  const [activeMenu, setActiveMenu] = useState('all') ;
  const filterData = activeMenu === "all" ? food_list : food_list.filter((f)=>f.category.toLowerCase() === activeMenu)

  return (
  <>
    <div className="flex flex-col items-center">

        <div className="hide-scrollbar flex overflow-scroll gap-3 mt-5 flex md:justify-center items-center">
        {
            menu.map((item, index)=>(
            <div key={index} className='flex' >
             <MenuTab  image={item.image} onClick={()=>setActiveMenu(item.category.toLowerCase())} isActive={activeMenu == item.category.toLowerCase()} />
            </div>
            ))
        }
        </div>

        <div className="mt-12 max-w-7xl flex flex-wrap justify-evenly items-cneter">
            {
                filterData.map((item, index) => (
                   <div key={index} className="flex flex-wrap justify-evenly items-center">
                    <FoodItems food={item} />
                   </div>
                ))  
            }
        </div>
    </div>
  </>
  )
}

export default Menu