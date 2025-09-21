"use client"
import axios from 'axios'
import { redirect } from 'next/navigation'

import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
  let [getGrocery,setGrocery] = useState([])
  let findGroceryCat = ()=>{
     axios.get(`http://localhost:5050/admin/sub-grocery/view`)
     .then((ress)=>{
       return ress.data
     })
     .then((finalRess)=>{
       if(finalRess.status==1){
         setGrocery(finalRess.data)
         toast.success(finalRess.message)
       }
     })
  }
  useEffect(()=>{
     findGroceryCat()
  },[])
  
  /* image preview.. proramming start */
    let [preview,setPreview] = useState(`https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png`)
    let imageChange = (event)=>{
      let imgUrl =URL.createObjectURL(event.target.files[0])
      setPreview(imgUrl)
    }

    let insertSubData = (event)=>{
       event.preventDefault()
       let formData = new FormData(event.target)
       axios.post(`http://localhost:5050/admin/sub-grocery/insert-subcat`,formData)
       .then((ress)=>{
         console.log(ress.data)
       })
    }
  /* preview closed */
/* add parent category in sub category page */

  return (
    <div>
        <div className='mx-8'>
       <h5>Home / Add SubCategory</h5>
    </div>
    <section className='bg-slate-200 p-4 h-screen '>
        <div className='bg-white shadow-lg p-3 rounded'>
            <h3 className='font-bold text-[20px] rnd p-2'>SubCategory Name</h3>
            <form action="" onSubmit={insertSubData}>
                <label htmlFor="" className='block p-3'>SubCategory Title</label>
                <input type="text" name='subcategory'  placeholder='Category name' className='border w-[100%] p-2 rounded'/>
               <div className='mt-5 text-slate-900'>
               <label htmlFor="" className='mt-5'>Select ParentCategory Name</label>
                 <select name="parentCategory" id="" className='w-[100%] border p-3'  placeholder=''>
                  {getGrocery.length>=1 ?
                    getGrocery.map((items,index)=>{
                       return(
                        <option value={items._id} className=''>{items.CategoryName}</option>
                       )
                    })
                  :
                  'please wait..'
                  }
                  
                  </select>
               </div>

                
                <div className='grid grid-cols-2 gap-5'>
                  <div>
                  <label htmlFor="" className='block p-3'>SubCategory Image</label>
                  <input type="file" onChange={imageChange} name='subcatImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
                  </div>
                  <div>
                    <img src={preview} alt=""  className='w-[100px] pt-3'/>
                  </div>


                </div>

                <label htmlFor="" className='block p-3'>Category Description</label>
                 <textarea name="dec"  id="" className='w-[100%] p-2 border' placeholder='Category Description'/>

                
                 <div className='flex gap-3'> 
                 <h5 className='p-3'>Status:</h5>
                     <label htmlFor=""  className='mt-3'>Active</label>
                    <input type="radio" name='subStatus' value={1}/>
                    <label htmlFor=""  className='mt-3'>DeActive</label>
                    <input type="radio"  name='subStatus' value={0}/>
                 </div>
                 <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Category</button>
            </form>

        </div>
        <ToastContainer/>
     </section>
    </div>
  )
}
