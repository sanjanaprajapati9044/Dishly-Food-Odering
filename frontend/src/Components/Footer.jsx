import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import { RiFacebookCircleLine } from "react-icons/ri";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <>
    <div className="bg-black text-white px-10 mt-auto ">
        <div className="flex m-4 pt-8 gap-13 flex-col md:justify-center md:flex-row  md:gap-64  ">
            <div className="  md:w-[30%]">
                <img className="w-32 mb-3" src={assets.footer_logo} alt=""/>
                <p className='text-[12px] mb-3'>At Dishly, we bring your favorite flavors straight to your doorstep. From delicious meals to quick bites and sweet treats, discover a world of food made to satisfy every craving. Enjoy a seamless ordering experience, explore amazing dishes, and make every meal special with Dishly.</p>
                <div className="flex gap-1 items-center ">
                    <RiFacebookCircleLine className=' text-[35px]  hover:text-amber-600' />
                    <FaWhatsapp className=' text-[30px] hover:text-amber-600' />
                    <FaInstagram className='text-[30px] hover:text-amber-600'/>
                </div>
            </div>
            <div className="flex flex-col ">
                <h4 className='text-xl font-bold'>COMPANY</h4>
                <Link className='text-[12px] hover:text-amber-600' to='/'>Home</Link>
                <Link className='text-[12px] hover:text-amber-600' to='/about'>About US</Link>
                <Link className='text-[12px] hover:text-amber-600'to='delivery'>Delivery</Link>
                <Link className='text-[12px] hover:text-amber-600'to='privacy'>Privacy Policy</Link>
            </div>
            <div className="flex flex-col ">
                <h4 className='text-xl font-bold'>GET IN TOUCH</h4>
                <p className='text-[12px] hover:text-amber-600'>+1-121-456-7890</p>
                <p className='text-[12px] hover:text-amber-600'>contact@dishly.com</p>
            </div>
        </div>
        <hr />
        <p className='text-[12px]  text-center p-2'>Copyright2024&copy;Dishly.com - All Right Reserved</p>
    </div>
    </>
  )
}

export default Footer