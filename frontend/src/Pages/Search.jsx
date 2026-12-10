import React from 'react'
import { useContext } from 'react';
import { useState } from 'react'
import { StoreContext } from '../context/StoreContext';
import FoodItems from '../Components/FoodItems';

const Search = () => {
  const {food_list} = useContext(StoreContext);
  const [query, setQuery] = useState('');

  const search = query.trim();

  const results = food_list.filter((f)=> f.name.toLowerCase().includes(search)  || f.category.toLowerCase().includes(search)  );
  console.log(search)
  console.log(food_list)
  console.log(results)

  return (
    <>
    <div className="">
        <div className="w-full flex justify-center items-center  mt-5">
            <input type="text" className="p-2  border-2 border-amber-600 w-[50%] rounded outline-none " placeholder='Search Food' onChange={(e)=>setQuery(e.target.value)} />
        </div>
       <div className="">
         {
            !search ? 
            <div className="flex justify-center items-center text-amber-600 mt-10"> <p className="">Search something...</p></div> :
           
            <div className="flex  justify-center items-center mt-10 w-full">
              <div className="flex  justify-evenly items-center  md:max-w-7xl">
              {
                results.map((r)=>(
                  <FoodItems food={r} />
                ))
              }
              </div>
            </div>
         }
       </div>

    </div>
    </>
  )
}

export default Search