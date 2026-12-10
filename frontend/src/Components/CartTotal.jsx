import React, { useContext, useState } from 'react'
import { StoreContext } from '../context/StoreContext';

const CartTotal = () => {

    const {currency, deliveryFee, cartData, food_list} = useContext(StoreContext);
    let [cartItem, setCartItem] = useState([]);

    cartItem = food_list.filter((item)=> cartData[item._id]);

    let subTotal = 0;
    cartItem.map((item)=>(
    subTotal = subTotal + item.price * cartData[item._id]
    ));
    

    return (
    <>
    <div className="w-full flex flex-col items-end gap-3 mt-3">
        <div className="flex flex-col w-full text-[18px]">
            <p className="flex justify-between">Sub Total <span>{currency}{subTotal}</span> </p>
            <p className="flex justify-between">Delivery fees<span>{currency}{deliveryFee}</span></p>
            <p className="flex justify-between border-b border-t my-3">Total <span>{currency}{subTotal + deliveryFee}</span></p>
        </div>
    </div>
    </>
  )
}

export default CartTotal