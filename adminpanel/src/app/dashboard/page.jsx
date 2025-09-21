import Link from 'next/link'
import React from 'react'

export default function Dashboard() {
  return (
    <div>
         <div className=' bg-[#1A122B] text-white p-4 w-[100%]'>
       <h5>Home / Dashboard</h5>
    </div>
       <section className='  bg-[#1A122B] h-[80vh]'>
       <div>
        <img src="https://cdn.dribbble.com/users/3593/screenshots/2475280/linechart.gif" alt="" className='h-[50vh] w-[100%]' />
        </div>
        <div className=''>
        <img src="https://cdn.dribbble.com/users/36655/screenshots/1910802/gradientchart.gif" alt=""  className='h-[30vh] w-[100%]'/>
        
        </div>
        {/* <div>
        <img src="https://miro.medium.com/v2/resize:fit:1400/1*KkhTvwxPhJlk20zmP-7hfQ.gif" alt="" className='h-[50vh]' />
        </div>  */}
       

       </section>
    </div>
  )
}

