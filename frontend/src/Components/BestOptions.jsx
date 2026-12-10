import React, { useEffect, useState,useRef } from 'react'
import axios from 'axios'
import { bestFood } from '../assets/assets'


const  BestOptions= () => {

  return (<>
    <div className="max-w-7xl px-5 py-8  ">
      <section className="hide-scrollbar max-w-7xl mx-auto px-4 py-8 ">  
        {/* 2 row scroll area */}
        <div className="hide-scrollbar grid grid-rows-2 grid-flow-col auto-cols-max gap-x-6 gap-y-4 overflow-x-auto  scroll-smooth">
          {bestFood.map((item, index) => (
            <div key={index}  className="w-28 md:w-36 text-center cursor-pointer group">
              <img src={item} alt={item.name} className="w-24 h-24 md:w-32 md:h-32 mx-auto  object-cover group-hover:scale-105 transition-transform"/>  
            </div>
          ))}
        </div>

        <hr className="mt-8 border-gray-200" />
      </section>
    </div>
  </>)
}

export default BestOptions