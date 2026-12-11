import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import axios from 'axios'
import { toast } from 'react-toastify'
const List = () => {
  const [foodList, setFoodList] = useState([])
  const api_url = import.meta.env.VITE_API_URL;

  const fetchFoodList = async()=>{
    try {
      const response = await axios.get(`${api_url}/api/food/list`);
      if(response.data.success){
        setFoodList(response.data.data);
        console.log(response.data.data)
      }else{
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const removeFood = async(_id)=>{
    
    try {
      const response = await axios.post(`${api_url}/api/food/remove`,{_id});
      fetchFoodList();
      toast.success("Food removed");
    } catch (error) {
      toast.error(error.message);
    }

  }

useEffect(()=>{
  fetchFoodList();
},[]);
  
  return (
   
<AdminLayout>
  <div className="w-full flex flex-col gap-5">

    {/* Heading */}
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">All Food</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage all your food products here.
        </p>
      </div>

      <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-lg text-sm font-semibold">
        Total Items: {foodList.length}
      </span>
    </div>

    {/* Table Header */}
    <div className="hidden md:grid grid-cols-[100px_2fr_1.2fr_1fr_100px] items-center gap-4 px-6 py-4 bg-amber-50 border border-amber-200 rounded-xl">
      <p className="font-bold text-gray-700">Image</p>
      <p className="font-bold text-gray-700">Product Name</p>
      <p className="font-bold text-gray-700">Category</p>
      <p className="font-bold text-gray-700">Price</p>
      <p className="font-bold text-gray-700 text-center">Action</p>
    </div>

    {/* Product List */}
    <div className="flex flex-col gap-3">

      {foodList.map((item, index) => (

        <div
          key={index}
          className="grid grid-cols-[65px_minmax(0,1fr)_40px] md:grid-cols-[100px_2fr_1.2fr_1fr_100px] items-center gap-x-3 gap-y-2 md:gap-4 px-4 md:px-6 py-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:border-amber-400 hover:shadow-md transition-all duration-200"
        >

          {/* Image */}
          <div className="row-span-3 md:row-span-1">
            {/* <img
              src={`${api_url}/images/${item.image}`}
              alt={item.name}
              className="w-14 h-14 md:w-16 md:h-16 object-cover rounded-xl border border-gray-100 bg-gray-50"
            /> */}
            <img
              src={`${api_url}/images/${item.image}`}
              alt={item.name}
              decoding="async"
              className="w-20 h-16 md:w-32 md:h-[85px] object-cover rounded-xl border border-gray-100 bg-gray-50 shadow-sm [image-rendering:-webkit-optimize-contrast] contrast-105 saturate-110"
            />
          </div>

          {/* Name */}
          <div className="col-start-2 row-start-1 md:col-auto md:row-auto min-w-0">
            <p className="font-semibold text-gray-800 text-sm md:text-base truncate">
              {item.name}
            </p>
          </div>

          {/* Category */}
          <div className="col-start-2 row-start-2 md:col-auto md:row-auto min-w-0">
            <span className="md:hidden text-xs text-gray-400">
              Category: 
            </span>
            <span className="inline-block text-xs sm:text-sm font-medium text-amber-700 bg-amber-50 px-3 py-1 rounded-lg">
              {item.category}
            </span>
          </div>

          {/* Price */}
          <div className="col-start-2 row-start-3 md:col-auto md:row-auto">
            <span className="md:hidden text-xs text-gray-400">
              Price: 
            </span>
            <span className="font-semibold text-gray-800 text-sm">
              ₹{item.price}
            </span>
          </div>

          {/* Action */}
          <div className="col-start-3 row-start-1 md:col-auto md:row-auto md:justify-self-center">
            <button
              type="button"
              onClick={() => removeFood(item._id)}
              className="w-9 h-9 rounded-lg bg-red-50 text-red-500 text-xl font-bold hover:bg-red-500 hover:text-white transition-all cursor-pointer flex items-center justify-center"
              title="Delete Product"
            >
              ×
            </button>
          </div>

        </div>

      ))}

    </div>

  </div>
</AdminLayout>
  )
}

export default List