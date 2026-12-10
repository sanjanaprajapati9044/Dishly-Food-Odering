import React, {useContext, useState, useEffect}from 'react'
import Login from '../Components/Login'
import { StoreContext } from '../context/StoreContext'
import { assets } from '../assets/assets'
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import CartTotal from '../Components/CartTotal';
const Cart = () => {
  const { navigate, cartData, food_list, addToCart, removeFromCart, deleteFromCart,url} = useContext(StoreContext)
  let  [cartItem, setCartItem] = useState([])
  
  cartItem = food_list.filter((item)=> cartData[item._id]);
  console.log(cartItem);

  return (
    <>
    {cartItem != 0 ?
    <div className=" flex flex-col  border-gray-300 w-full mb-10 pl-9 ">
      <div className="grid grid-cols-6 w-full border-b pl-9 border-gray-300 place-items-center  py-1">
        <p className='text-[15px] font-[500]'>Items</p>
        <p className='text-[15px] font-[500]'>Title</p>
        <p className='text-[15px] font-[500]'>Price</p>
        <p className='text-[15px] font-[500]'>Quantity</p>
        <p className='text-[15px] font-[500]'>Total</p>
        <p className='text-[15px] font-[500]'>Remove</p>
      </div>
      
      {
        cartItem.map((item,index)=>(
          <div key={index} className="grid grid-cols-6 w-full border-b pl-9 border-gray-300 place-items-center py-1 ">
            <img className='w-15 h-15 object-contain' src={url+'/images/'+item.image} alt="" />
            <p>{item.name}</p>
            <p>{item.price}</p>
            <div className="flex h-full justify-start items-center gap-1 text-[13px] shadow-gray-200 bg-white rounded-full"  >
              <p className='bg-red-200 rounded-full' onClick={()=>addToCart(item._id)}><FaPlus /></p>
              <p>{cartData[item._id]}</p>
              <p className='bg-green-200 rounded-full ' onClick={()=>removeFromCart(item._id)}><FaMinus /></p>
            </div>
            <p>{item.price * cartData[item._id] }</p>
            <p onClick={()=>deleteFromCart(item._id)}>X</p>
          </div>
        )) 
      }
       
      {/* cart total */}
      <div className="w-full flex flex-col items-end mt-5 ">
        <div className="w-[30%] flex flex-col gap-3 flex-end px-10 ">
          <h5 className="text-2xl font-bold font-bold  ">Cart Totals</h5>
          <div className="w-[100%]  flex flex-col items-end">
            <CartTotal />
          </div>
          <button className=' px-2 py-1 self-end bg-amber-600 border text-white border-amber-600 rounded hover:bg-white hover:text-black font-[500]' onClick={()=>navigate('/placeOrder')}>Place Order</button> 
        </div>
      </div>
    </div>: 
    <div className="w-full min-h-screen flex justify-center items-center "><img src={assets.emptyCart} alt="Empty Cart" className="w-[550px] " /> </div>
    }

      
    </>
  )
}

export default Cart