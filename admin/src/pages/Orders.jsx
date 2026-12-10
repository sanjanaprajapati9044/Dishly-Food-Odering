import React from 'react'
import AdminLayout from '../components/AdminLayout'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
const Orders = () => {
  const [orderList, setOrderList] = useState([]);
  const api_url = import.meta.env.VITE_API_URL;

  const currency =  "₹";

  const fetchOrderList = async () => {
    
    try {
      const response = await axios.get(api_url+'/api/order/orderList')
      setOrderList(response.data.data);
    } catch (error) {
      console.log(error.message);
    }
  }
  
  const statusHandler = async(e,orderId) => {
      try {
        const response = await axios.post(api_url+'/api/order/status',{orderId,status:e.target.value});
        if(response.data.success){
          await fetchOrderList();
        }
      } catch (error) {
        console.log(error);
        
      }
  }
  useEffect(()=>{
    fetchOrderList();
  },[])
  return (
   <AdminLayout>
     <div className="px-10 py-6">
        <h2 className="font-bold text-2xl mb-6">Order Page</h2>
        <div className="flex flex-col gap-4">
          {
          orderList.map((order) => (
            <div
              key={order._id}
              className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr] items-center gap-4 text-sm px-4 py-3 border border-amber-600/40 text-gray-700"
            >
              {order.items.map((item, index) => (
                <div key={index}>
                  <img
                    className="w-10"
                    src={url + "/images/" + item.image}
                    alt=""
                  />
                  <p>
                    {index === order.items.length - 1
                      ? `${item.name} x ${item.quantity}`
                      : `${item.name} x ${item.quantity}, `}
                  </p>
                </div>
              ))}
              <p>
                {currency}
                {order.amount}.00
              </p>
              <p>Items: {order.items.length}</p>
              <select value={order.status} onChange={(e)=>statusHandler(e, order._id)} id="" className="border-2 px-2 py-2 border-amber-600/40 outline-none rounded" >
                <option value="Food Processing">Food Processing </option>
                <option value="Out of Delivery">Out of Delivery</option>
                <option value="Delivered">Delivered</option>   
              </select>
              
            </div>
          ))}
        </div>
      </div>
   </AdminLayout>
  )
}

export default Orders