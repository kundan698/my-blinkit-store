'use client'
import axios from 'axios'
import { redirect } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    /* set preview */
     let [preview,setpreview] = useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
     let getPreview =(event)=>{
        let getURL = URL.createObjectURL(event.target.files[0])
        setpreview(getURL)
     }
    /* closed preview */
    let [getData,setData] = useState(false)
    let submitForm = (event)=>{

        let sliderData = new FormData(event.target)
        axios.post(`http://localhost:8080/admin/slider/insert`,sliderData)
        .then((ress)=>{
          if(ress.status==0){
            toast.error('Oops added failed..')
          }
          else{
            setData(true)
            toast.success('Slider data added Successfully..')
          }
         
         
        })
        .catch((error)=>{
          toast.error('Oops added failed..')
          console.log(error)
        })
        event.preventDefault()
       
    }

    useEffect(()=>{
      if(getData){
        redirect('/view-slider')
       
      }
    },[getData])
  return (
    <div>
    <div className='mx-8'>
    <h5>Home / Slider Details</h5>
 </div>
 <section className='bg-slate-200 p-4 h-screen '>
     <div className='bg-white shadow-lg p-3 rounded'>
        
         <form action="" onSubmit={submitForm}>
             <label htmlFor="" className='block p-3'>Slider Name</label>
             <input type="text" name='ProductName'  placeholder='Product name' className='border w-[100%] p-2 rounded'/>
              <div className='grid grid-cols-2 gap-4 pt-4'>
                <div>
                <label htmlFor="" className='block p-3'>Slider Image</label>
                <input onChange={getPreview} type="file" name='sliderImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
                </div>
                <div>
                    <img src={preview} alt=""  width={100}/>
                </div>

              </div>

             <label htmlFor="" className='block p-3'>Heading</label>
              <textarea name="sliderDec1"  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>
              <label htmlFor="" className='block p-3'>Sub heading</label>
              <textarea name="sliderDec2"  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>

             
              <div className='flex gap-3'> 
              <h5 className='p-3'>Status:</h5>
                  <label htmlFor=""  className='mt-3'>Active</label>
                 <input type="radio" name='sliderStatus' value={1}/>
                 <label htmlFor=""  className='mt-3'>DeActive</label>
                 <input type="radio" name='sliderStatus' value={10}/>
              </div>
              <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Slider</button>
         </form>

     </div>
     
      <ToastContainer/>
  </section>
   </div>
  )
}
