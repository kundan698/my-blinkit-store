'use client'
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';
import { redirect, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { tokenCreate } from "./slice/loginSlice";



export default function Home() {
  let Router = useRouter()
  let getToken=useSelector((state)=>{
   return state.loginReducer.token
  })
  let dispatch =useDispatch()
  
  let [getStatus,setStatus] = useState(false)
  let LoginAuth = (event)=>{
    event.preventDefault()
    let obj ={
      email:event.target.email.value,
      password:event.target.password.value
    }
    axios.post(`http://localhost:8080/admin/login`,obj)
    .then((ress)=>{
       if(ress.data.status==0){
        toast.error(ress.data.message)
       }
       else{
         dispatch(tokenCreate({token:ress.data.token}))
        toast.success('Login successfully done....')
        setStatus(true)
       }
    })
  }
  useEffect(()=>{
    if(getToken!=='' && getToken!==undefined){
     Router.push('/dashboard')
    }
    
  },[getStatus])
  return (
      <div>
        <div class="flex items-center h-screen w-full gbs">
      <div class="w-full  rounded   text-white p-8 m-4 md:max-w-sm md:mx-auto logins">
      <span class="block w-full text-xl uppercase font-bold mb-4">Login</span>      
        <form onSubmit={LoginAuth} class="mb-4" action="/" method="post">
          <div class="mb-4 md:w-full">
            <label for="email" class="block text-xs mb-1">Username or Email</label>
            <input class="w-full border rounded p-2 outline-none focus:shadow-outline bg-transparent" type="email" name="email" id="email" placeholder="Username or Email"/>
          </div>
          <div class="mb-6 md:w-full">
            <label for="password" class="block text-xs mb-1">Password</label>
            <input class="w-full border rounded p-2 outline-none focus:shadow-outline bg-transparent" type="password" name="password" id="password" placeholder="Password"/>
          </div>
          <button type="submit" class="bg-indigo-950 w-[100%] shadow-2xl hover:bg-green-950 text-white uppercase text-sm font-semibold px-4 py-2 rounded">Login</button>
        </form>


        <a class="text-blue-700 text-center text-sm underline" href="/login">Forgot password?</a>
    </div>
    <ToastContainer />
  </div>
     
      </div>
  );
}
