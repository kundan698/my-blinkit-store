'use client'
import React from 'react'
import { RxCross2 } from "react-icons/rx";


export default function DetectLocation() {
  return (
    <div className=''>
        <div className='bg-[rgba(0,0,0,0.5)] fixed h-screen w-screen z-20' >

        </div>
         <div className='bg-white  p-4 top-[180px]  w-[500px] fixed left-[50px] z-30'>
            <div>
                
                 <img src="https://blinkit.com/05aab09cecdb08c7f753.png" alt="" className='table mx-auto h-[180px] w-[180px]'/>
                  <h5 className='text-center text-neutral-500 p-2 text-[18px] font-bold'>Oops!</h5>
                  <p className='text-center p-2 text-neutral-600 w-[300px] table mx-auto'>Blinkit is not available at this location at the moment. Please select a different location.</p>
            </div>
         </div>
    </div>
  )
}
