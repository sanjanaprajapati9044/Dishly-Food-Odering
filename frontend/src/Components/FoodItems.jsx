import React, { useContext, useState } from 'react'
import { FaStar } from "react-icons/fa6";
import { CiStar } from "react-icons/ci";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import {StoreContext} from '../context/StoreContext'
const FoodItems = ({food}) => {

  const {cartData, addToCart, removeFromCart, url} = useContext(StoreContext);
  const {_id, name, image, description, price, quantity} = food
  const [active, setActive] = useState(0);
  
  console.log(url+'/images'+image)
  return (
    
    <>
    <div  className="h-[300px] w-60 flex flex-col gap-6 pb-5 mb-6 shadow-sm hover:shadow-blue-500/50  rounded-lg">
        
        <div className=" h-[65%] w-[100%]  rounded-lg overflow-hidden relative" >
          <img className='h-[100%] w-[100%] object-cover transition-transform duration-300 hover:scale-110 rounded-lg absolute' src={url+'/images/'+image} alt=""  />
          {!cartData[_id]? 
          <p className='bg-white absolute  text-[15px] absolute z-6 bottom-1 right-2  rounded-full p-1' onClick={()=>addToCart(_id)} ><FaPlus /></p> :
          
          (
           <div className="flex justify-center items-center gap-1 text-[13px] absolute z-6 bottom-1 right-2 bg-white px-1 py-[2px] rounded-full"  >
            <p className='bg-red-200 rounded-full p-[1px]' onClick={()=>addToCart(_id)}><FaPlus /></p>
            <p>{cartData[_id]}</p>
            <p className='bg-green-200 rounded-full p-[1px]' onClick={()=>removeFromCart(_id)}><FaMinus /></p>
           </div>
          )}
        </div>
         
        <div className="px-5 h-[35%] relative">
            <div className="flex justify-between items-center">
              <p className="text-[15px] font-bold">{name}</p>
              <div className="">
                {[ 1, 2, 3, 4,5].map((i) => (
                <button key={i} onClick={() => setActive(i)}>
                  {active >= 0+i ? (
                    <FaStar className="text-amber-500 " />
                  ) : (
                    <CiStar className="text-yellow-400 " />
                  )}
                </button>
              ))}
              </div>
            </div>
            <p className="text-[12px] mb-2 ">{description}</p>
            <p className="text-[15px] text-amber-500 absolute bottom-[0px]  right-3 font-bold">&#8377;{price}</p>
        </div> 
    </div>
    </>
  )
}

export default FoodItems