import React, { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
import FoodItems from './FoodItems';


const FoodDisplay = () => {

  const {food_list} = useContext(StoreContext);
  console.log(food_list)
  return (
    <div className='flex flex-wrap justify-evenly md:justify-evenly  md:max-w-7xl'>
      {
       food_list.map((food,index)=>(
        <FoodItems key={index} food={food} />
       ))
      }
    </div>
  )
}

export default FoodDisplay