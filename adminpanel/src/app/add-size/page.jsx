"use client"
import axios from 'axios'
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
  let [getSize,setSize] = useState(false)
   let SizeData =(event)=>{
     let SizeName=event.target.SizeName.value;
     let SizeStatus=event.target.SizeStatus.value;
     let TotalValue = {SizeName,SizeStatus}
    axios.post('http://localhost:8080/admin/size/insert',TotalValue)
    .then((response)=>{
      if(response.status==0){
        toast.error('Oops.. failed.')
      }
      else{
        setSize(true)
        toast.success('Size data added successfully..')
        console.log(response.data)
      }
     

    })
    .catch((error)=>{
     
    })
    event.preventDefault()
    
   }
   useEffect(()=>{
    if(getSize){
      redirect('/view-size')
    }
   },[getSize])
  return (
    <div>
         <div className='mx-8'>
       <h5>Home / Add Size</h5>
    </div>
    <section className='bg-slate-200 p-4 h-screen '>
        <div className='bg-white shadow-lg p-3 rounded'>
            <h3 className='font-bold text-[20px] rnd p-2'>Add Size</h3>
            <form action="" onSubmit={SizeData}>
                <label htmlFor="" className='block p-3'>Size Name</label>
                <input type="text" name='SizeName'  placeholder='Enter Size name xl,s...' className='border w-[100%] p-2 rounded'/>
                
               
                <div className='flex gap-3'>
                 <h5 className='p-3'>Status:</h5>
                     <p className='mt-3'>Active</p>
                    <input type="radio"  name='SizeStatus' value={1}/>
                    <p className='mt-3'>DeActive</p>
                    <input type="radio"  name='SizeStatus' value={0}/>
                 </div>
                <div>
                   
                    <div className='mt-3 p-2'>
                    
                       
                        <button type='submit' className='bg-green-800 text-white p-2 rounded w-[200px]'>Add Size</button>
                        <Link href={'/view-size'}>
                        <button type='submit' className='bg-slate-900 mx-4 text-white p-2 rounded w-[200px]'>View Size</button>
                        </Link>
                    </div>
                </div>
                
                
                
            </form>

        </div>
        
          <ToastContainer/>
     </section>
    </div>
  )
}
