import React from 'react'
import Navbar from '../Components/Navbar'
import Header from '../Components/Header'
import BestOptions from '../Components/BestOptions'
import FoodDisplay from '../Components/FoodDisplay'
import Footer from '../Components/Footer'
import AppDownload from '../Components/AppDownload'
const Home = () => {
  return (
    <>
      
      <div className="overflow-hidden">
        <Header />
        <div className="w-full flex flex-col items-center ">
         
          <BestOptions/>
          <FoodDisplay />
        </div>
        <AppDownload/>
        </div>
      
    </>
  )
}

export default Home