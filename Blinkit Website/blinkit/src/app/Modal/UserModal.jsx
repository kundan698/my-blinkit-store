'use client'
import React, { useContext } from 'react'
import { ContextBlinkit } from '../ContextApi'
import { CiUser } from "react-icons/ci";
import { CiLogout } from "react-icons/ci";
import Link from 'next/link';

export default function UserModal({getUser,setUser}) {
  let {getProfile,getToken,setToken,getContact,setContact} = useContext(ContextBlinkit)
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.5)] h-screen w-screen fixed z-30' onClick={()=>setUser(!getUser)}>

        </div>
        <div className='bg-[#fff] rounded-lg bbs w-[270px] top-[90px] fixed z-40 right-[150px] '>
          <div>
          <h4 className='text-[18px] font-bold text-zinc-600 p-4'>My Account</h4>
           <p className='text-[14px] text-gray-900 p-4 font-bold'>Mob:+91-{getContact}</p>
          </div>

          <div className='relative' id='eff'>
             <div className='ht'>

             </div>
            <Link href={'/my-order'} className='text-[14px] text-stone-600 p-4  mx-2 m-2 cursor-pointer eff' onClick={()=>setUser(!getUser)}>My Orders
              <div className=' effect'>

              </div>
              </Link><br />
            <a className='text-[14px] text-stone-600 p-4  mx-2 m-2 cursor-pointer eff '>Saved Address
            <div className=' effect'>

             </div>
              </a><br />
            <a className='text-[14px] text-stone-600 p-4  mx-2 m-2 cursor-pointer eff '>E-Gift-Cards
            <div className=' effect'>

               </div>
              </a><br />
            <a className='text-[14px] text-stone-600 p-4  mx-2 m-2 cursor-pointer eff '>
              
              FAQ's
              <div className="effect"></div>
              </a><br />
            <a className='text-[14px] text-stone-600 p-4  mx-2 m-2 cursor-pointer eff '>Account Privacy
               <div className="effect"></div>
              </a><br />

          </div>
          <div className='' onClick={()=>setUser(!getUser)}>
            <a  onClick={()=>setToken(getToken='')} className='text-[14px] cursor-pointer text-stone-600 p-4 mx-2 eff'>LogOut
            <div className="effect"></div>
            </a>
          </div>

          <div className='flex gap-2 mt-3 p-2' id='sim'>
           
             <div className=''>
             <img src="https://media-cldnry.s-nbcnews.com/image/upload/t_fit-1240w,f_auto,q_auto:best/MSNBC/Components/Photo/_new/110322-qr-code-hmed-425p.jpg" alt="" className='h-[100px] w-[120px]' />
             </div>
              
              <div>
              <h4 className=' font-bold text-zinc-500 mt-2'>Simple way to
              get groceries</h4>
              <h4 className='text-cyan-400 font-bold'>in minutes</h4>
              <p className='text-[14px] text-neutral-500'>Scan the QR code and download blinkit app</p>
              </div>
            
           
            
          </div>
        </div>
    </div>
  )
}
