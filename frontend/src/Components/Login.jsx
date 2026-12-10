import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
import { toast } from 'react-toastify'
import axios from 'axios'
const Login = () => {

  const {url, navigate, token , setToken} = useContext(StoreContext)
  const [currentState, setCurrentState] = useState("Login")
  const [agree, setAgree] = useState(false)
  const [data, setData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const onChangeHandler = (e) => {
    const { name, value } = e.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    let newUrl = url;
    if(currentState === "Login"){
      newUrl += '/api/user/login'
    }else{
      newUrl += '/api/user/register';
    }
     
    const response = await axios.post(newUrl,data);
    if(response.data.success){
      setToken(response.data.token);
      localStorage.setItem("token",response.data.token);
      if(currentState === "Login"){
        toast.success("Login successfully");
      }else{
        toast.success("Registered Successfully")
      }
      navigate('/')
    }else{
      toast.error(response.data.message)
    }
    
  }

  const toggleState = () => {
    setCurrentState((prev) => (prev === "Login" ? "Sign up" : "Login"))
  }

  const inputClass =
    "bg-transparent border-2 border-gray-300 text-black rounded-lg py-2 px-2 outline-none " +
    "md:text-white md:placeholder:text-white md:caret-white"

  return (
    <div className="w-full overflow-hidden">
      <div className="relative w-full min-h-screen overflow-hidden">
        <img
          className="absolute inset-0 w-full h-full object-cover object-right"
          src={assets.login_img}
          alt=""
        />
        <div className="w-[350px] top-20 left-2 md:left-64 bg-white absolute z-10 rounded-lg md:bg-white/20 md:backdrop-blur-md">
          <form
            onSubmit={onSubmitHandler}
            autoComplete="off"
            className="md:text-white px-4 flex flex-col gap-3"
          >
            <h1 className="text-center mt-5 mb-4 font-bold text-2xl">{currentState}</h1>

            {currentState === "Sign up" && (
              <input
                name="name"
                value={data.name}
                onChange={onChangeHandler}
                className={inputClass}
                type="text"
                placeholder="Enter name"
                autoComplete="off"
                required
              />
            )}

            <input
              name="email"
              value={data.email}
              onChange={onChangeHandler}
              className={inputClass}
              type="email"
              placeholder="Enter Email"
              autoComplete="off"
              required
            />

            <input
              name="password"
              value={data.password}
              onChange={onChangeHandler}
              className={inputClass}
              type="password"
              placeholder="Password"
              autoComplete="new-password"
              required
            />

            {currentState === "Login" && (
              <Link to="/reset-password" className="text-right underline text-blue-700">
                Reset Password?
              </Link>
            )}

            <button
              type="submit"
              className=" rounded-lg py-3 bg-amber-600 text-white  mt-2 md:hover:bg-white md:hover:text-amber-600 font-medium text-xl cursor-pointer"
            >
              {currentState === "Login" ? "Login" : "Create account"}
            </button>

            <label className="text-[10px] flex gap-1 items-center">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                required
              />
              By continuing, I agree to the terms of use & privacy policy.
            </label>

            <p className="text-center text-[12px] mt-5 mb-2">
              {currentState === "Login" ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={toggleState}
                className="text-blue-700 underline cursor-pointer"
              >
                {currentState === "Login" ? "Sign up" : "Login"}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login