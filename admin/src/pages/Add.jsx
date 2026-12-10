import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { IoMdCloudUpload } from "react-icons/io";
import axios from 'axios'
import { toast } from 'react-toastify';
const Add = () => {
    const api_url = import.meta.env.VITE_API_URL;
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name:'',
        description:'',
        category:'',
        price:'',
    });
    
    const onChangeHandler = (e)=>{
        const name = e.target.name;
        const value = e.target.value;
        setData((data)=>({...data,[name]:value}))

    }
    
    const onSubmitHandler = async(e) =>{
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price",data.price);
        formData.append("category",data.category);
        formData.append("image",image)
        try {
            const response = await axios.post(`${api_url}/api/food/add`,formData);
            if(response.data.success){
            setData({name:'',
                description:'',
                category:'',
                price:'',});
            
            setImage(false);
            toast.success(response.data.message)
            }else{
            toast.error(response.data.message);
            }
        } catch (error) {
            
        }
    }
   
  return (
    <AdminLayout>
       <form onSubmit={onSubmitHandler} className='h-[80%] w-[50%] text-[18px] text-gray-700 flex flex-col gap-3 mx-5 my-10 px-4 py-5' >
        <div className="flex flex-col  gap-2">
            <p className="">Upload Image</p>
           <label htmlFor="upload">
            <div className="w-[100px] h-[100px] text-2xl border flex justify-center items-center cursor-pointer" >
                {
            
                    !image  ?  <IoMdCloudUpload /> : <img src={api_url.createObjectapi_url(image)} />
                }
            </div>
            </label>
            <input type="file" onChange={((e)=>setImage(e.target.files[0]))} className="" id='upload' required  hidden/>
        </div>
        <div className="flex flex-col gap-2">
            <p className="">Product Name</p>
            <input  type="text" name='name' onChange={onChangeHandler} value={data.name} className="w-[50%] border rounded outline-none px-2 py-1" placeholder='Type Here' required/>
        </div>
        <div className="flex flex-col gap-2">
            <p className="">Product Description</p>
            <textarea name="description" onChange={onChangeHandler} value={data.description} className='w-[100%] border rounded px-3 py-2'  id="" placeholder='write content Here' required></textarea>
        </div>
        <div className="flex gap-6">
            <div className="flex flex-col gap-2">
                <p className="">Product Category</p>
                <select name="category" onChange={onChangeHandler} value={data.category} className="border rounded px-2 py-1">
                  <option value="--" className="">Select Category</option>
                  <option value="salad">Salad</option>
                  <option value="Matar Paneer">Matar Paneer</option>
                  <option value="Rolls">Rolls</option>
                  <option value="Sandwitch">Sandwitch</option>
                  <option value="Cake">Cake</option>
                  <option value="Pasta">Pasta</option>
                  <option value="Pizza">Pizza</option>
                  <option value="Noodles">Noodles</option>
                  <option value="Idli">Idli</option>
                  <option value="Dosa">Dosa</option>
                </select>
            </div>
            <div className="flex flex-col gap-2 ">
                <p className="">Product Price</p>
                <input type="number" name='price' value={data.price} onChange={onChangeHandler} className="w-[50%] border rounded outline-none px-2 py-1 " placeholder='Price' required/>
            </div>
        </div>
        <button className="mt-5 cursor-pointer self-start bg-amber-600 px-10 py-2 text-xl font-[500] text-white rounded hover:bg-white hover:text-black hover:border hover:border-amber-600" type='submit'>Add</button>
        </form> 
    </AdminLayout>
  )
}

export default Add