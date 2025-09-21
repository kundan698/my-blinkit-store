 "use client"
import Link from 'next/link';
import React from 'react'
import { CiLogin } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { CiLock } from "react-icons/ci";
import { useDispatch } from 'react-redux';
import { LogOut } from './slice/loginSlice';


export default function Modal() {
  let dispatch = useDispatch()
  return (
    <div>
        <div className='h-[100px] w-[130px] bg-white shadow-lg fixed right-[20px] top-[50px] z-10 rounded-lg'>
         <div className=' gap-3  cursor-pointer flex p-3'>
             <p> <CiUser  className='text-[20px]'/></p>
            <p className='bdr'>Profile </p>

         </div>
         <div className='border'></div>
         <div className='gap-3 cursor-pointer flex p-3'>
          <p><CiLock  className='text-[20px]'/></p>
         <button type='button' onClick={()=>dispatch(LogOut())}>LogOut</button>
         </div>
        </div>
    </div>
  )
}
