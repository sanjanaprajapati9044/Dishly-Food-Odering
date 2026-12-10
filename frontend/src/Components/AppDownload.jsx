import React from 'react'
import { assets } from '../assets/assets'
const AppDownload = () => {
  return (
    <div className="appDownload flex flex-col items-center w-full gap-4 py-4 m-15">
       <h1 className='text-3xl text-center font-[600]'>For Better Experience Download <br/> Dishly App</h1>
       <div className="flex ">
          <img className='w-50  active:scale-90' src={assets.playStore}  alt="" />
          <img className='w-50 active:scale-90 ' src={assets.apple}  alt="" />
       </div>
    </div>
  )
}

export default AppDownload