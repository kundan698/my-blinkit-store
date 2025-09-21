'use client'
import axios from 'axios';
import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    let insertTobaccoData = (event)=>{
         event.preventDefault()
         let formData = new FormData(event.target)
         axios.post(`http://localhost:5050/admin/tobacco-cat/insert`,formData)
         .then((ress)=>{
             console.log(ress.data)
             toast.success(ress.data.message)
         })
    }
    let [preview,setPreview] = useState(``)
    let getImagePath = (event)=>{
        let url = URL.createObjectURL(event.target.files[0])
        setPreview(url)
    }

  return (
     <div>
        <div className='mx-8'>
        <h5>Home /Tobacco  Category</h5>
     </div>
     <section className='overflow-y-scroll p-4 h-screen '>
         <div className='bg-white shadow-lg p-3 rounded'>
             <h3 className='font-bold text-[20px] rnd p-2'>Add Category</h3>
             <form action="" onSubmit={insertTobaccoData} >
                 <label htmlFor="" className='block p-3'>Category Name</label>
                 <input type="text"  name='CategoryName'  placeholder='Category name' className='border w-[100%] p-2 rounded'/>
                <div className='grid grid-cols-2 gap-6'>
                 <div>
                 <label htmlFor="" className='block p-3'>Category Image</label>
                 <input onChange={getImagePath} type="file" name='CategoryImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
                
                 </div>
                 <div>
                   <img src={preview} alt=""  className='w-[100px] pt-3 cursor-pointer'/>
                 </div>
                </div>
    
                 <label htmlFor="" className='block p-3'>Category Description</label>
                  <textarea  name="CategoryDec"  id="" className='w-[100%] p-2 border' placeholder='Category Description'/>
    
                 
                  <div className='flex gap-3'> 
                  <h5 className='p-3'>Status:</h5>
                      <label htmlFor=""  className='mt-3'>Active</label>
                     <input  type="radio"  name='categoryStatus' value={1}/>
                     <label htmlFor=""  className='mt-3'>DeActive</label>
                     <input  type="radio"  name='categoryStatus' value={0}/>
                  </div>
                 <div className='flex gap-4'>
                 <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Category</button>
                
                 <button className='bg-green-700 text-white rounded w-[300px] p-2 text-center'>View Parent Category</button>
                
                 </div>
             </form>
    
         </div>
         
          <ToastContainer/>
      </section>
       </div>
  )
}
