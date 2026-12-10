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
      <div className=" flex flex-col gap-3 px-5 py-3">
        <p className="text-2xl font-bold">All Food</p>
        <div className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr] border-y py-2 ">
          <p className="text-xl font-[700]">Image</p>
          <p className="text-xl font-[700]">Name</p>
          <p className="text-xl font-[700]">Category</p>
          <p className="text-xl font-[700]">Price</p>
          <p className="text-xl font-[700]">Action</p>
        </div>
        {
          foodList.map((item, index) => (
          <div className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr] border-b " key={index}>
            <img src={`${url}/images/`+ item.image} alt="" className="h-13 w-13 object-contain" />
            <p className="">{item.name}</p>
            <p className="">{item.category}</p>
            <p className="">{item.price}</p>
            <p className="" onClick={()=>removeFood(item._id)}>X</p>
          </div>
          ))
        }
      </div>
    </AdminLayout>
  )
}

export default List