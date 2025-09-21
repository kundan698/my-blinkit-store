"use client"
import axios from 'axios'
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
     let [getData,setData] = useState(false)
    let ColorInsert =(event)=>{
      let colorName=event.target.colorName.value
      let colorCode=event.target.colorCode.value
      let colorStatus=event.target.colorStatus.value
      let allData = {colorName,colorCode,colorStatus}
       /*  let FormColor = new FormData(event.target) */
       console.log(allData)
        axios.post(`http://localhost:8080/admin/color/insert`,allData)
        .then((response)=>{
          if(response.status==0){
            window.alert('Error')
          }
          else{
            setData(true)
          }
          
            console.log(response.data)
            toast.success('color data added successfully..')
        
            
        })
        event.preventDefault()
        
    }
    useEffect(()=>{
       if(getData){
        console.log(getData)
         redirect('/view-color')
       }
    },[getData])
   
  return (
    <>
     <div className=' bg-purple-500 text-white w-[100%]  p-2'>
       <h5>Home / Add Color</h5>
    </div>
     <section className='bg-slate-200 p-4 h-screen '>
        <div className='bg-white shadow-lg p-3 rounded'>
            <h3 className='font-bold text-[20px] rnd p-2 text-center'>Add New Color</h3>
            <form action="" onSubmit={ColorInsert}>
                <label htmlFor="" className='block p-3'>Color Name</label>
                <input type="text" name='colorName'  placeholder='Enter color name' className='border w-[100%] p-2 rounded'/>
                <label htmlFor="" className='block p-3'>Color Code</label>
                <input type="text" name='colorCode'  placeholder='#ffff' className='border w-[100%] p-2 rounded'/>
                <div>
                    <p className='p-3'>Color Pick</p>
                    <input type="color" name='colorInsert'  placeholder='select your color' className=' cursor-pointer  rounded  mx-2'/>
                </div>
                <div className='flex gap-3'>
                 <h5 className='p-3'>Status:</h5>
                     <p className='mt-3'>Active</p>
                    <input type="radio"  name='colorStatus' value={1}/>
                    <p className='mt-3'>DeActive</p>
                    <input type="radio"  name='colorStatus' value={0}/>
                 </div>
                <div>
                   
                    <div className='mt-3 p-2 flex gap-6'>
                    
                       
                        <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg w-[200px]'>Add Color</button>
                        <Link href={'/view-color'}>
                        <button type='submit' className='bg-blue-500 text-white p-2 rounded-lg w-[200px]'>View Color</button>
                        </Link>
                    </div>
                </div>
                
                
                
            </form>

        </div>
        
       <ToastContainer/>
     </section>
    </>
   
  )
}
