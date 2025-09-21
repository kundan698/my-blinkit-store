'use client'
import React, { useState } from 'react'
import { RxCross2 } from "react-icons/rx";
import DetectLocation from './DetectLocation';


export default function LocationModal({getLocation,setLocation}) {
    let  [getDetect,setDetect] = useState(false)
  return (
    <div>
        {getDetect ? <DetectLocation/> : ''}
        <div className='bg-[rgba(0,0,0,0.5)] fixed h-screen w-screen z-20' onClick={()=>setLocation(!getLocation)}>

        </div>
         <div className='bg-white p-4 top-[90px] h-[100px] w-[500px] fixed left-[50px] z-30'>
            <div>
                 <p className=' text-stone-600'>Change Location</p>
                 <RxCross2  className='absolute right-1 top-1 cursor-pointer' onClick={()=>setLocation(!getLocation)}/>

                 <div className='flex gap-3' >

                 <button onClick={()=>setDetect(!getDetect)} className='bg-[#0C831F] hover:bg-lime-800 text-white p-2 rounded mt-2'>Detect my location</button>
                  <p className='border rounded-full h-[40px] w-[40px] p-2 text-neutral-400 text[14px] text-center mt-2'>OR</p>
                   <input type="text" placeholder='Search delivery location' className='border rounded-lg p-2'/>
                 </div>
            </div>
         </div>
    </div>
  )
}
