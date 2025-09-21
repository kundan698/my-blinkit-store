'use client'
import React, { useContext, useEffect, useState } from 'react'
import { ContextBlinkit } from '../ContextApi'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CiCircleCheck } from "react-icons/ci";
import Link from 'next/link';
import { redirect } from 'next/dist/server/api-utils';
import { useRouter } from 'next/navigation';

export default function page() {
    let Route = useRouter()
    const {Cart,getToken,getProfile} = useContext(ContextBlinkit)
    const [tAmount,setTAmount] = useState(0)
    const ShippingCharge = 25
    const HandlingCharge = 5
    useEffect(()=>{
       let Total = 0
       Cart.filter((ele)=>{
         Total+=(ele.ProductPrice*ele.QTY)
       })
       setTAmount(Total)
       console.log('total amount place order',tAmount)
    },[Cart])
    const [checkDelivery,setDelivery] = useState(1)
    const [getUser,setUser] = useState({
        
       username:'',
       phone:'',
       email:'',
       password:'',
       address:'',
      
    })

    const PlaceOrder = (event)=>{
       let obj ={...getUser}
        obj[event.target.name] = event.target.value
        setUser(obj)
        console.log('place order data',obj)
    }
    let [getSuccess,setSuccess] = useState(false)
    let UserDetails = (event)=>{
       event.preventDefault()
       let obj ={
          checkDelivery,
          getUser,
          Cart,
          getToken,
          tAmount
       }
       axios.post(`http://localhost:5050/website/place-order/insert`,obj)
       .then((ress)=>{
           console.log(ress.data)
           toast.success(ress.data.message)
           setSuccess(true)
       })
    }
    useEffect(()=>{
       if(getToken=='' || getToken==undefined || getToken==null){
         Route.push('/sign-in')
       }
    },[getToken])
  return (
    <div>
         {!getToken ? 
          <>
            <div className='max-w-[500px] mx-auto shadow-xl p-4'>
              <div>
                 <h5 className='text-red-500 text-center p-2 font-bold '>Oops! you have to make your coount</h5>
                <img src="https://st.depositphotos.com/18722762/51522/v/450/depositphotos_515228776-stock-illustration-online-registration-sign-login-account.jpg" alt="" className='w-[300px] h-[300px] table mx-auto'/>
                <Link href={'/sign-in'}>
                <button className='p-2 text-white w-[300px] table mx-auto rounded-[20px] text-center bg-amber-400 font-bold uppercase'>SignIn</button>
                </Link>
              </div>
            </div>
          </>
         :
           
         <div className='max-w-[1170px] mx-auto grid grid-cols-[60%_auto] mt-[50px]'>
          {getSuccess ? 
           <>
             <div className='bg-white shadow-lg rgt'>
               <div className='table mx-auto p-4'>
                 <img src="https://i.gifer.com/7efs.gif" alt="" className='h-[100px] w-[100px]' />
               {/* <CiCircleCheck  className='text-[#0C831F] text-[50px] font-bold'/> */}
                 
               </div>
               <div>
               <p className='text-center text-[#0C831F]'>Hey,{getProfile}</p>
                 <h5 className='text-[20px] font-bold text-center'>Your Order is Confirmed!</h5>
                  <h5 className='text-center text-[#0C831F] text-[20px]'>Thank you</h5>
                  <Link href={'/'}>
                  <button className='bg-[#0C831F] table mx-auto rounded-[20px] grn p-2 text-center text-white'>Continue Shopping</button>
                  
                   </Link>
               </div>
             </div>
           </>
          :
          
          <div className='bg-white shdw p-2'>
          <div>
             <h4 className='text-[18px] font-bold text-blue-400 p-4 text-center'>Welcome user Please fill the correct Delivery Address</h4>

          </div>
           <div className='table mx-auto p-2 bg-white shdw rounded-full'>
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Blinkit-yellow-app-icon.svg" alt="" className='w-[50px] h-[50px]'/>
           </div>
           
<form className="max-w-sm mx-auto shdw1" onSubmit={UserDetails}>
<div className="mb-5">
  <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter your name</label>
  <input onChange={PlaceOrder} value={getUser.username} name='username' placeholder='please enter name' type="text" id="base-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"/>
</div>

<div className="mb-5">
  <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter your Phone</label>
  <input onChange={PlaceOrder} value={getUser.phone} name='phone' placeholder='Enter your phone' type="tel" id="base-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"/>
</div>
<div className="mb-5">
  <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter your Email</label>
  <input onChange={PlaceOrder} value={getUser.email} name='email' placeholder='Enter your email' type="email" id="base-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"/>
</div>

<div className="mb-5">
  <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter your Full Address</label>
  <textarea onChange={PlaceOrder} value={getUser.address} name='address' placeholder='Enter your address' type="text" id="base-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"/>
</div>
<div className="mb-5">
  <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter your Password</label>
  <input onChange={PlaceOrder} value={getUser.password} name='password' placeholder='Enter your password' type="text" id="base-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"/>
</div>
<div className="mb-5">
  <div className='flex gap-3'>
  <label htmlFor="">Cash on Delivery</label>
  <input onChange={(event)=>setDelivery(event.target.value)} checked={checkDelivery==1 ? true : ''} name='status'  type="checkbox" />
  </div>
</div>

<div className="mb-5">
  <div className='flex gap-3'>
  <label htmlFor="">Rozar Pay</label>
  <input onChange={(event)=>setDelivery(event.target.value)} name='status' checked={checkDelivery==2 ? true : ''} type="checkbox" />
  </div>
</div>
<div>
<button type='submit' className='place'>Place Order</button>
</div>


</form>

        </div>
          }
            
            <div className='bgrr p-4 shadow-lg'>
               <div>
                  <h5 className='p-2 font-bold text-green-600 text-center'>Your Product Details</h5>
               </div>
               <div className=''>
                {Cart.map((items,index)=>{
                   return(
                    <div className='flex justify-between p-2 brd' key={index}>
                    <h5>{items.ProductName}</h5>
                    <h5>Product Price:{items.ProductPrice}*{items.QTY}={items.ProductPrice*items.QTY}.00</h5>
                 </div>
                   )
                })}
                 
                 <div className='flex justify-between p-2 brd'>
                    <h5>Total Grand</h5>
                    <h5>{tAmount+ShippingCharge+HandlingCharge}.00</h5>
                 </div>
               </div>
            </div>
             <ToastContainer />
        </div>

         }
        
    </div>
  )
}
