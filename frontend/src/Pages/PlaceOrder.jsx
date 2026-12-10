import React, { useContext, useState } from 'react'
import CartTotal from '../Components/CartTotal'
import { StoreContext } from '../context/StoreContext'
import { assets } from '../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'

const PlaceOrder = () => {
  const {navigate, food_list, cartData, currency, deliveryFee, url, token}  = useContext(StoreContext)
  
  let subTotal = 0;
  food_list.forEach((item)=>{
    if(cartData[item._id] > 0){
    subTotal = subTotal + item.price * cartData[item._id]
   }
  });

  const totalDelivery = subTotal + deliveryFee;

  const [data, setData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    pincode:'',
    country:'',
    phone:''

  })

  const onChangeHandler = (e) =>{
    const name = e.target.name;
    const value = e.target.value;
    setData((prev)=>({...prev, [name]:value}));
  }

 
  const handleSubmit = async (e) => {
   e.preventDefault();
   let orderItems = [];

   food_list.forEach((item)=>{
     if(cartData[item._id]>0){
      orderItems.push({...item,quantity:cartData[item._id]})
      
     }
   })

    let orderData = {
      address:data,
      items:orderItems,
      amount:totalDelivery
    }
    try{ 
      let response = await axios.post(url+"/api/order/place", orderData, {headers:{token}})
      if(response.data.success){
        const {session_url} = response.data;
        window.location.replace(session_url);
      }else{
        toast.error("Error");
      }
    }catch(error){
      toast.error(error.message);
    }
   
  }

  return (
    <>
    <div>
        <form  className="grid md:grid-cols-[1fr_1fr] mt-4 px-10 py-3 gap-32 grid-cols-1 grid-rows-2" onSubmit={handleSubmit}>
          <div className="">
            <h5 className='font-bold text-2xl mb-10'>Delivery Information</h5>
            <div className="flex gap-2">
              <input type="text" value={data.firstName} name='firstName' onChange={onChangeHandler} className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full " placeholder='Full Name' required/>
              <input type="text" value={data.lastName} name='lastName' onChange={onChangeHandler} className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full " placeholder='Last Name' required/>
            </div>
            <input type="email" value={data.email} name='email' onChange={onChangeHandler} className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full "  placeholder='Email' required/>
            <div className="flex gap-2">
              <input type="text" value={data.street} name='street' onChange={onChangeHandler}  className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full " placeholder='Street'required />
              <input type="text" value={data.city} name='city' onChange={onChangeHandler} className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full " placeholder='City' required/>
            </div>
            <div className="flex gap-2">
              <input type="text" value={data.state} name='state' onChange={onChangeHandler} className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full " placeholder='State' required/>
              <input type="text" value={data.pincode} name='pincode' onChange={onChangeHandler} className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full " pattern='[0-9]{6}' placeholder=' Pincode' required />
            </div>
            <input type="tel" value={data.phone} name='phone' onChange={onChangeHandler}  className="border-2 border-gray-300 rounded-md p-2 mb-2 w-full " placeholder='phone number' pattern='[0-9]{10}' required />
          </div>

          {/* Order Summary */}
          <div  className="flex flex-col justify-between items-end w-[80%] gap-3">
            <h5 className="text-2xl font-bold font-bold mb-10 self-start">Order Summary</h5>
            <CartTotal />
            <button  className="px-2 py-1 border border-amber-600 rounded bg-amber-600 text-white hover:bg-white hover:text-black font-[500]" type='submit'>Proceed to Checkout</button>
          </div>
        </form>
    </div>
    </>
  )
}

export default PlaceOrder