'use client'
import React, { useEffect, useState } from 'react'
import { CiUser } from "react-icons/ci";
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineKey } from "react-icons/md";
import { IoShieldCheckmarkSharp } from "react-icons/io5";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import axios from 'axios';
import { redirect } from 'next/dist/server/api-utils';
import { useRouter } from 'next/navigation';

export default function page() {
    let route = useRouter()
   /*  http://localhost:5050/website/sign-up */
    let [getUser,setUser] = useState({
         username:'',
         password:'',
         phone:'',
         email:'',
         otp:''
    })
    let userData = (event)=>{
         let obj ={...getUser}
         let inputName = event.target.name;
         let inputValue = event.target.value;
         obj[inputName] = inputValue
         setUser(obj)
         console.log(obj)
    }
    let [getOTP,setOTP] = useState(false)
    let AuthData = (event)=>{
         event.preventDefault()
         axios.post(`http://localhost:5050/website/sign-up`,getUser)
         .then((ress)=>{
             console.log(ress.data)
             setOTP(true)
             toast.success(ress.data.message)
         })
    }
    let [getSuccess,setSuccess] = useState(false)
    let verifyotp = (event)=>{
        event.preventDefault()
        axios.post(`http://localhost:5050/website/verify-otp`,getUser)
        .then((ress)=>{
            if(ress.data.status==0){
              toast.error(ress.data.message)
            }
            else{
             console.log(ress.data)
             toast.success(ress.data.message)
             setSuccess(true)
            }
             
        })
    }
    useEffect(()=>{
         if(getSuccess){
           route.push('/')
         }
    },[getSuccess])
    return (
        <>
           <div className=''>
             {getOTP ? 
             

             <div className='max-w-[700px] mx-auto  shado h-[400px]  mt-5 grid grid-cols-[50%_auto]'>
                <div className='bg-slate-300 lft'>
                    <img src="https://play-lh.googleusercontent.com/kXJYGrvy4pvHwzw6tMgf-KPthnPDg4RvvoOTgffwSuHCUL63WVxaj3ojX3ADBS0UiD0" alt="" className='h-full w-full' />
                </div>
                <div className='mt-5'>
                     <h5 className='text-center text-[14px] text-neutral-500' id='wel'>Please Enter your Correct otp kindly check your Email..</h5>
                    <form className="max-w-xs mx-auto mt-[30%]" onSubmit={verifyotp}>
                        <div className="relative">
                            <span className="absolute start-0 bottom-3 text-gray-500 dark:text-gray-400">
                            <IoShieldCheckmarkSharp />


                            </span>
                            <input  onChange={userData} autoFocus value={getUser.otp} type="text"  name='otp' id="floating-phone-number" className="block py-2.5 ps-6 pe-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"  placeholder=" " />
                            <label  className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:start-6 peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter your otp.</label>
                        </div>

                        
                        <button className='bg-[#e849b8] btn1 p-3 w-[310px] text-center text-white mt-3 rounded-3xl font-bold uppercase'>Veryfy OTP</button>
                        <div>
                            <p className='text-center text-[12px] text-neutral-500 mt-3'>All are <span className='text-[#0C831F] font-bold cursor-pointer hover:underline'>privacy Policy</span>with <span className='text-[#0C831F] font-bold cursor-pointer hover:underline'>Terms & conditions</span></p>
                        </div>
                    </form>

                </div>
            </div>



             :
             <div className='max-w-[700px] mx-auto shado h-[400px]  mt-5 grid grid-cols-[50%_auto]'>
                <div className='bg-slate-300 lft'>
                    <img src="https://pbs.twimg.com/media/FXeTUxHUcAAsD1L?format=jpg&name=900x900" alt="" className='h-full w-full' />
                </div>
                <div className='mt-5'>
                     <h5 className='text-center text-[14px] text-neutral-500' id='wel'>Welcome my dear Customer  please fill the correct details & make your account?</h5>
                    <form className="max-w-xs mx-auto" onSubmit={AuthData}>
                        <div className="relative">
                            <span className="absolute start-0 bottom-3 text-gray-500 dark:text-gray-400">
                            <CiUser />

                            </span>
                            <input onChange={userData} value={getUser.username} type="text" name='username' id="floating-phone-number" className="block py-2.5 ps-6 pe-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"  placeholder=" " />
                            <label  className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:start-6 peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter your name.</label>
                        </div>

                        <div className="relative mt-4">
                            <span className="absolute start-0 bottom-3 text-gray-500 dark:text-gray-400">
                            <MdOutlineMail />
                            </span>
                            <input onChange={userData} value={getUser.email} type="text" name='email' id="floating-phone-number" className="block py-2.5 ps-6 pe-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"  placeholder=" " />
                            <label  className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:start-6 peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter your email.</label>
                        </div>
                        <div className="relative mt-4">
                            <span className="absolute start-0 bottom-3 text-gray-500 dark:text-gray-400">
                            <FaPhoneAlt />

                            </span>
                            <input onChange={userData} value={getUser.phone} type="tel" name='phone' id="floating-phone-number" className="block py-2.5 ps-6 pe-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"  placeholder=" " />
                            <label  className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:start-6 peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter your phone.</label>
                        </div>

                        <div className="relative mt-4">
                            <span className="absolute start-0 bottom-3 text-gray-500 dark:text-gray-400">
                            <MdOutlineKey />
                            </span>
                            <input onChange={userData} value={getUser.password} type="text" name='password' id="floating-phone-number" className="block py-2.5 ps-6 pe-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"  placeholder=" " />
                            <label  className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:start-6 peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter your password.</label>
                        </div>
                        <button className='bg-[#8b1a7a] btn1 p-3 w-[310px] text-center text-white mt-3 rounded-3xl font-bold uppercase'>SignUp</button>
                        <div>
                            <p className='text-center text-[12px] text-neutral-500 mt-3'>All are <span className='text-[#0C831F] font-bold cursor-pointer hover:underline'>privacy Policy</span>with <span className='text-[#0C831F] font-bold cursor-pointer hover:underline'>Terms & conditions</span></p>
                        </div>
                    </form>

                </div>
            </div>
             }
            
        </div>
           <ToastContainer />
        </>
        
    )
}
