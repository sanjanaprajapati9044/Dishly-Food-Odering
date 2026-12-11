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
  <div className="w-full flex flex-col gap-5">

    {/* Page Header */}
    <div className="flex items-center justify-between flex-wrap gap-3">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Order Management
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage and track all customer orders.
        </p>
      </div>

      <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-lg text-sm font-semibold">
        Total Orders: {orderList.length}
      </div>
    </div>

    {/* Desktop Table Header */}
    <div className="hidden md:grid grid-cols-[2fr_1fr_0.8fr_1.3fr] items-center gap-4 px-5 py-4 bg-amber-50 border border-amber-200 rounded-xl">
      <p className="font-bold text-gray-700">Products</p>
      <p className="font-bold text-gray-700">Amount</p>
      <p className="font-bold text-gray-700">Total Items</p>
      <p className="font-bold text-gray-700">Order Status</p>
    </div>

    {/* Order List */}
    <div className="flex flex-col gap-4">

      {orderList.map((order) => (

        <div
          key={order._id}
          className="bg-white border border-gray-200 rounded-xl shadow-sm hover:border-amber-300 hover:shadow-md transition-all duration-200 overflow-hidden"
        >

          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_0.8fr_1.3fr] items-center gap-4 p-4 sm:p-5">

            {/* Products */}
            <div className="flex flex-col gap-3 min-w-0">

              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 md:hidden">
                Ordered Products
              </p>

              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 min-w-0"
                >
                  <div className="w-14 h-14 shrink-0 bg-gray-50 border border-gray-100 rounded-lg p-1 flex items-center justify-center">
                    <img
                      src={api_url + "/images/" + item.image}
                      alt={item.name}
                      className="w-full h-full object-contain rounded-md"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            {/* Amount */}
            <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center border-t md:border-0 border-gray-100 pt-3 md:pt-0">
              <p className="text-sm text-gray-500 md:mb-1">
                Total Amount
              </p>
              <p className="text-base font-bold text-gray-900">
                {currency}{order.amount}.00
              </p>
            </div>

            {/* Total Items */}
            <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center">
              <p className="text-sm text-gray-500 md:mb-1">
                Total Items
              </p>
              <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-lg text-sm font-semibold">
                {order.items.length} Items
              </span>
            </div>

            {/* Order Status */}
            <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center border-t md:border-0 border-gray-100 pt-3 md:pt-0">

              <p className="text-sm text-gray-500 md:mb-2">
                Order Status
              </p>

              <select
                value={order.status}
                onChange={(e) => statusHandler(e, order._id)}
                className={`w-auto max-w-full text-sm font-semibold border rounded-lg px-3 py-2 outline-none cursor-pointer transition focus:ring-2 focus:ring-amber-600/20
                  ${
                    order.status === "Delivered"
                      ? "bg-green-50 text-green-700 border-green-200"
                      : order.status === "Out of Delivery"
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}
              >
                <option value="Food Processing">
                  Food Processing
                </option>
                <option value="Out of Delivery">
                  Out of Delivery
                </option>
                <option value="Delivered">
                  Delivered
                </option>
              </select>

            </div>

          </div>

          {/* Order Footer */}
          <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Order ID: {order._id}
            </p>
          </div>

        </div>

      ))}

    </div>

  </div>
</AdminLayout>

  )
}

export default Orders