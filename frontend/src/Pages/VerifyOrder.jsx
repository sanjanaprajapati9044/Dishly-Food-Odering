import React, { useState, useContext,useEffect  } from 'react'
import { useSearchParams} from 'react-router-dom'
import { StoreContext } from '../context/StoreContext';
import { toast } from 'react-toastify';
import axios from 'axios';
const VerifyOrder = () => {
  const [searchParams] = useSearchParams()
  const success = searchParams.get('success');
  const orderId = searchParams.get('orderId');

  const {url, navigate, setCartData} = useContext(StoreContext);
  const verifyPayment = async () => {
    try {
       const response = await axios.post(url+'/api/order/verify',{success, orderId}) 
       if(response.data.success){
        setCartData({})
        toast.success("payment successful")
        navigate('/order',{replace:true});
       }else{
        toast.error("Payment Cancel")
        navigate('/cart', { replace: true })
       }
    } catch (error) {
    console.log(error.message)
      toast.error(error.message)
      navigate('/cart', { replace: true })
    }
  }
    useEffect(() => {
    verifyPayment()
  }, [])


  return ( 
    <>
     <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 border-4 border-gray-300 border-t-amber-600 rounded-full animate-spin"></div>
      <p>Verifying payment...</p>
    </div>
      
    </>
  )
}

export default VerifyOrder