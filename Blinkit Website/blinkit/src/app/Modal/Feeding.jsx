'use client'
import React from 'react'

export default function Feeding({getFeed,setFeed}) {
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.9)] fixed z-[99] h-screen w-screen' onClick={()=>setFeed(!getFeed)}>

        </div>
        <div className='bg-white  rounded-2xl w-[700px]  fixed left-[300px] z-[100] top-[250px]'>
          <div className='btms'>
           <h5 className='text-center font-bold text-black text-[18px] p-2'>Daily Feeding Program</h5>
            <p className='text-[14px] text-neutral-500 text-center p-3'>Working towards a malnutrition-free India. Feeding India is a not-for-profit organisation, working to solve hunger, malnutrition and food wastage in India. Your contribution will help us serve regular meals to marginalized communities across India. All donations made by Indian taxpayers are eligible for tax deduction under Section 80G of the Income Tax Act, 1961 Please refer the link https://www.feedingindia.org/terms/donor for detailed terms & conditions</p>
          </div>
          <div>
             <h5 className='text-[#0C831F] text-center p-3'>Sounds Good</h5>
         </div>
        </div>
        
    </div>
  )
}
