'use client'
import React, { useContext, useEffect, useState } from 'react'
import { FiSearch } from "react-icons/fi";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { ContextBlinkit } from '../ContextApi';
import Link from 'next/link';
import LoginModal from '../Modal/LoginModal';
import UserModal from '../Modal/UserModal';
import CartModal from '../Modal/Cart';
import { FaIndianRupeeSign } from "react-icons/fa6";
import LocationModal from '../Modal/LocationModal';
import { TiArrowSortedDown } from "react-icons/ti";

export default function Header() {

    let {Cart,setCart,getToken,setToken} = useContext(ContextBlinkit)
    let [getScroll,setScroll] = useState(false)

    let [tAmount,setTAmount] = useState(0)
     let ShippingCharge = 25;
     useEffect(()=>{
       let total = 0
       Cart.filter((ele)=>{
        total+= (ele.ProductPrice*ele.QTY)
        console.log('total amount',total)
       })
       setTAmount(total)
       console.log('total amount',tAmount)
     },[Cart])
    useEffect(()=>{
       window.onscroll =(()=>{
        let scrollHeight = scrollY
        if(scrollHeight>=100){
          setScroll(true)
          console.log(getScroll)
        }
        else{
           setScroll(false)
        }
       })
    },[getScroll])

    let [getLogin,setLogin] = useState(false)
    let [getUser,setUser] = useState(false)
    let [getCartModal,setCartModal] = useState(false)
    let [getLocation,setLocation] = useState(false)
  return (
    <>
    {getLocation ? <LocationModal getLocation={getLocation} setLocation={setLocation}/> : ''}
      {getUser ? <UserModal getUser={getUser} setUser={setUser}/> : ''}
     {getLogin ? <LoginModal getLogin={getLogin} setLogin={setLogin}/> : ''}
     {getCartModal ? <CartModal getCartModal={getCartModal} setCartModal={setCartModal}/> : ''}

<nav className= "bg-white  z-[-30] bdr1 border-gray-200 p-4 head dark:bg-gray-900" >
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto ">
    <Link href={'/'} className="flex relative items-center space-x-3 rtl:space-x-reverse">
        <h4 className='text-[#F8CB46] text-[40px]  bld font-fonts'>blink<span className='text-[#0C831F]'>it</span></h4>
        <div className='bdr absolute'>

        </div>
    </Link>
    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        
    </button>
     <div className='flex justify-between gap-12'>
        <div className='cursor-pointer' onClick={()=>setLocation(!getLocation)}>
       
        <h4 className='font-bold text-[20px] font-fonts'>Delivery in 8 Minutes</h4>
       
        <p className='text-[14px] font-fonts'>120 ,Block B,Sector 67,Noida,...</p>
        </div>
        <div>
            <form action="" className='flex'>
            <button className='border rnd'><FiSearch  className='text-[20px] font-bold text-center mx-4'/>
            </button>
                <input type="text"className='w-[550px] rnd1 border p-3' placeholder='Search blinkit...'/>
                
            </form>
        </div>
     </div>
    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
        <li className='mt-4'>
          {getToken ? 
           ''
          :
          <>
           <button type='button' onClick={()=>setLogin(!getLogin)} className="block py-2 px-3 text-zinc-600 font-fonts text-[20px]  rounded md:bg-transparent  md:p-0 dark:text-white md:dark:text-zinc-600" aria-current="page">Login</button>
          </>
          }
          
        </li>
        <li className='mt-4'>
          {getToken ? 
           <>
           
          <div className='flex'>
          <button type='button' onClick={()=>setUser(!getUser)}  className="block py-2 px-3 text-zinc-600  text-[20px]  rounded md:bg-transparent  md:p-0 dark:text-white md:dark:text-zinc-600 font-fonts font-bold" aria-current="page">Account</button>
          <TiArrowSortedDown className='text-[20px] mt-2 cursor-pointer' onClick={()=>setUser(!getUser)}/>
          </div>

         
           </>
          :
          <>
           <Link href={'/sign-in'}>
          <button type='button'  className="block font-fonts py-2 px-3 text-zinc-600  text-[20px]  rounded md:bg-transparent  md:p-0 dark:text-white md:dark:text-zinc-600" aria-current="page">SignIn</button>
          </Link>
          </>
          }
          
        </li>
        <li className='flex text-white'>
          <button className='bg-[#0C831F] font-fonts  flex gap-2 items-center p-2 font-bold w-[120px] rounded text-white'><Link href={'/my-order'}><AiOutlineShoppingCart  className='text-[25px]'/></Link>
          <p className='text-[14px] font-bold font-fonts' onClick={()=>setCartModal(!getCartModal)}>{Cart.length} items  <br />Rs.{tAmount}</p>
          </button>
         
          
        </li>
       
      </ul>
    </div>
  </div>
</nav>

    </>
  )
}
