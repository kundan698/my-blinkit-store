'use client'
import React, { useContext, useState } from 'react'
import { BsArrowLeft } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'animate.css'
import axios from 'axios';
import { FaCheckCircle } from "react-icons/fa";
import { MdArrowRightAlt } from "react-icons/md";
import Link from 'next/link';
import { ContextBlinkit } from '../ContextApi';


export default function LoginModal({ getLogin, setLogin }) {
    let {getToken,setToken,getProfile,setProfile,getContact,setContact} = useContext(ContextBlinkit)
    let [userLogin,setUerLogin] = useState({
        email:'',
        password:''
    })
    let Login = (event)=>{
         let obj ={...userLogin}
         obj[event.target.name] = event.target.value
         setUerLogin(obj)
         console.log(obj)
    }
    let [getSuccess,setSuccess] = useState(false)
    let LoginData = (event)=>{
         event.preventDefault()
         axios.post(`http://localhost:5050/website/login`,userLogin)
         .then((ress)=>{
            if(ress.status==0){
                 toast.error(ress.data.message)

            }
            else{
                 toast.success(ress.data.message)
                 setSuccess(true)
                 setToken(ress.data.token)
                 setProfile(ress.data.username)
                 setContact(ress.data.phone)
                 console.log('username',getProfile)
                 console.log('my token',getToken)
                 console.log('user number',getContact)
            }


         })
    }
    return (
        <div>
            <div className='h-[100vh] w-full fixed z-20 bg-[rgba(0,0,0,0.5)] ' onClick={() => setLogin(!getLogin)}>

            </div>
            <div className='bg-white p-4 animate__animated  animate__bounce rounded-lg w-[550px] fixed left-[30%] z-40 top-[25%] '>
                <BsArrowLeft onClick={() => setLogin(!getLogin)} className='absolute cursor-pointer text-[20px] font-bold text-black' />

                <div>
                    <div className='text-center'>
                        <img src="https://cdn.grofers.com/layout-engine/2023-11/app_logo.svg" alt="" className='h-[70px] w-[70px] text-center table mx-auto mb-3' />

                        <h5 className='text-[20px] font-bold text-[#333333]'>India's last minute app</h5>
                        <p className='text-[#6F6F6B]'>Login or Sign up</p>
                          
                          {getSuccess ? 
                           
                           <>
                            <div  className='text-center'>
                                 <p>Thank You</p>
                                 <p  className='text-center table mx-auto'><FaCheckCircle  className='text-[#0C831F] text-[30px] text-center'/>
                                 </p>
                               <p className='p-4'>Login Successfull</p>
                                <Link href={'/'}>
                                <button type='button' onClick={() => setLogin(!getLogin)} className='bg-[#0C831F] p-3 rounded-lg text-center w-[300px] text-white'>Continue Shopping 
                                </button>
                                </Link>
                                  
                            </div>
                           </>
                           :
                          
                           <form className="max-w-sm mx-auto mt-3" onSubmit={LoginData}>
                            
                            <div className="relative">
                                <div className="absolute inset-y-0 start-0 top-0 flex items-center ps-3.5 pointer-events-none">
                                <MdEmail />

                                </div>
                                <input onChange={Login} value={userLogin.email} name='email' type="email" id="phone-input" aria-describedby="helper-text-explanation" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  placeholder="Enter your email." required />
                            </div>

                            <div className="relative mt-3">
                                <div className="absolute inset-y-0 start-0 top-0 flex items-center ps-3.5 pointer-events-none">
                                <CiLock />


                                </div>
                                <input onChange={Login} value={userLogin.password} name='password' type="text" id="phone-input" aria-describedby="helper-text-explanation" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  placeholder="Enter your password." required />
                            </div>
                             <button className='bg-[#0C831F] p-3 text-center text-white rounded-lg w-[300px] mt-3 hover:bg-green-600'>Continue</button>
                             <p className='text-center mt-2 text-[12px] text-[#6F6F6B]'>By continuing, you agree to our <span className='term cursor-pointer'>Terms of service & Privacy policy</span></p>
                           
                        </form>

                          }


                        




                    </div>
                </div>

               <ToastContainer />
            </div>
        </div>
    )
}
