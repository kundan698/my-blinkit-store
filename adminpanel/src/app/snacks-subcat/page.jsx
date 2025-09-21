'use client'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    let [preview,setPreview] = useState(``)
    let imageChange = (event)=>{
         let url = URL.createObjectURL(event.target.files[0])
         setPreview(url)
    }
    const [getSnacks,setSnacks] = useState([])
    let SnacksData = ()=>{
         axios.get(`http://localhost:5050/admin/snacks-subcat/snacks-cat`)
         .then((ress)=>{
             return ress.data
         })
         .then((finalRess)=>{
             if(finalRess.status==1){
                setSnacks(finalRess.data)
             }
         })
    }
    useEffect(()=>{
         SnacksData()
    },[])

    let insertSnacksSubCata = (event)=>{
         event.preventDefault()
         let formData = new FormData(event.target)
         axios.post(`http://localhost:5050/admin/snacks-subcat/insert`,formData)
         .then((ress)=>{
             console.log(ress.data)
             toast.success(ress.data.message)
         })
    }
  return (
    <div>
                <div className='mx-8'>
               <h5>Home /Tobacco Add SubCategory</h5>
            </div>
            <section className='bg-slate-200 p-4 h-screen '>
                <div className='bg-white shadow-lg p-3 rounded'>
                    <h3 className='font-bold text-[20px] rnd p-2'>SubCategory Name</h3>
                    <form action="" onSubmit={insertSnacksSubCata}>
                        <label htmlFor="" className='block p-3'>SubCategory Title</label>
                        <input type="text" name='subcategory'  placeholder='Category name' className='border w-[100%] p-2 rounded'/>
                       <div className='mt-5 text-slate-900'>
                       <label htmlFor="" className='mt-5'>Select ParentCategory Name</label>
                         <select name="parentCategory" id="" className='w-[100%] border p-3'  placeholder=''>
                         
                            {getSnacks.map((items,index)=>{
                               return(
                                <option value={items._id} className=''  key={index}>{items.CategoryName}</option>
                               )
                            })}
                          
                          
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
