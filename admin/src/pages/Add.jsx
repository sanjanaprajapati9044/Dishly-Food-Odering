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
   
//    className="w-full min-h-full flex justify-center items-start"
//className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden text-gray-700"
//className="p-5 sm:px-7 sm:py-5 flex flex-col gap-4"
<AdminLayout>
  <div className="w-full min-h-full">

    <form
      onSubmit={onSubmitHandler}
      
      className="w-full bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden text-gray-700"
    >

      {/* Header */}
      <div className="px-5 sm:px-7 py-4 border-b border-gray-200 bg-gradient-to-r from-amber-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-xl">
            <IoMdCloudUpload />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Add Product
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Add a new product to your store.
            </p>
          </div>
        </div>
      </div>

      {/* Form Body */}
      <div  className="px-5 sm:px-8 py-6 flex flex-col gap-5">

        {/* Image */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-gray-800">
            Product Image
          </p>

          <label htmlFor="upload" className="self-start cursor-pointer group">
            <div className="w-28 h-28 rounded-xl bg-amber-50 border-2 border-dashed border-amber-300 flex justify-center items-center overflow-hidden text-4xl text-amber-600 transition hover:bg-amber-100 hover:border-amber-600">
              {
                !image ?
                  <IoMdCloudUpload /> :
                  <img
                    src={api_url.createObjectapi_url(image)}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
              }
            </div>
          </label>

          <p className="text-xs text-gray-400">
            Click to upload product image.
          </p>

          <input
            type="file"
            onChange={((e)=>setImage(e.target.files[0]))}
            id="upload"
            required
            hidden
          />
        </div>

        {/* Product Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-gray-800">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            onChange={onChangeHandler}
            value={data.name}
            className="w-full h-11 border border-gray-300 rounded-lg outline-none px-4 text-sm focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition"
            placeholder="Enter product name"
            required
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-gray-800">
            Product Description
          </label>

          <textarea
            name="description"
            onChange={onChangeHandler}
            value={data.description}
            rows={3}
            className="w-full resize-y border border-gray-300 rounded-lg outline-none px-4 py-3 text-sm focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition"
            placeholder="Write product description..."
            required
          ></textarea>
        </div>

        {/* Category & Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-800">
              Product Category
            </label>

            <select
              name="category"
              onChange={onChangeHandler}
              value={data.category}
              className="w-full h-11 bg-white border border-gray-300 rounded-lg outline-none px-3 text-sm cursor-pointer focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition"
            >
              <option value="--">Select Category</option>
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

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-800">
              Product Price
            </label>

            <input
              type="number"
              name="price"
              value={data.price}
              onChange={onChangeHandler}
              className="w-full h-11 border border-gray-300 rounded-lg outline-none px-4 text-sm focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition"
              placeholder="Enter product price"
              required
            />
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="px-5 sm:px-7 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
        <button
          type="submit"
          className="w-full sm:w-auto px-10 py-2.5 rounded-lg bg-amber-600 text-white text-sm font-semibold shadow-md shadow-amber-600/20 hover:bg-amber-700 active:scale-[0.98] transition cursor-pointer"
        >
          Add Product
        </button>
      </div>

    </form>
  </div>
</AdminLayout>


  )
}

export default Add