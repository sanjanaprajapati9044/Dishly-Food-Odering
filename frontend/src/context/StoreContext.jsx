import axios from 'axios';
import {createContext, useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
export const StoreContext  = createContext(null)

export const StoreContextProvider = (props) => {

    const api_url = import.meta.env.VITE_API_URL

    const [token, setToken] = useState(localStorage.getItem("token") || '')
    const [cartData, setCartData] = useState({});
    const [food_list, setFood_list] = useState([]);
    const currency =  "₹";
    const deliveryFee = 40

    const navigate = useNavigate();

    const fetchFood_list = async () =>{
      try {
        const response = await axios.get(api_url+'/api/food/list');
        if(response.data.success){
         setFood_list(response.data.data)
       }else{
        toast.error(response.data.message)
       }
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }

    const addToCart = async(_id) => {

       if(!_id) return;

        setCartData((prev)=> ({...prev, [_id] : (prev[_id] || 0) + 1 } ))   
       
        if(!token) return;
        console.log(token,typeof token, token.split('.').length)
       try {
            
        const response = await axios.post(api_url+'/api/cart/add',{_id},{headers:{token }})
        if(response.data.success) {
            toast.success("Add to cart");

        }else{

            setCartData((prev)=> ({...prev, [_id] : (prev[_id] || 0) + 1 - 1} ))
            console.log(response.data.message)
            toast.error(response.data.message)
        }    
       } catch (error) {
        console.log(error.message);
        toast.error(error.message);
       }
    }

    const  removeFromCart = async(_id) => {
       setCartData((prev)=> ({...prev, [_id] : (prev[_id] || 0) - 1 } )) 
       
       if(token){
        await axios.post(api_url+'/api/cart/remove',{_id},{headers:{token }} )
       }
    }
    

    const loadCartData = async ()=>{
        try {
            const response = await axios.post(api_url+'/api/cart/get',{}, {headers:{token}});
            if(response.data.success){
                setCartData(response.data.cartData);
            }else{
                toast.error(response.data.message)
            }

        } catch (error) {
            console.log(error.message)
            toast.error(error.message)
        }
        
    }

    useEffect(()=>{
        fetchFood_list();
        loadCartData();
    },[]); 

    const deleteFromCart = async(_id) => {

            setCartData((prev)=>{
                const copy = {...prev}
                delete copy[_id];
                return copy
            });
            if(token){
            await axios.post(url+'/api/cart/remove',{_id},{headers:{token }} )
        }
    }

   
    const contextValue = {
        currency,
        deliveryFee,
        navigate,
        food_list,
        cartData,
        setCartData,
        addToCart,
        removeFromCart,
        deleteFromCart,
        api_url,
        token,
        setToken
    }

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
