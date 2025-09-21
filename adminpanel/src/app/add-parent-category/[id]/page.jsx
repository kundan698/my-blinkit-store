"use client"
import axios from 'axios'
import { redirect, useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
  /* Preview state */
  let [preview,setpreview] = useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
  let getImagePath=(event)=>{
    console.log(event.target.files[0])
    let createUrl = URL.createObjectURL(event.target.files[0])
     setpreview(createUrl)
  }
  /* preview closed */
  /* controlled component input value */
    let [formobj,setformobj]= useState({
      CategoryName:'',
      CategoryDec:'',
      categoryStatus:1

      
    })
    let getValue = (event)=>{
        let obj ={...formobj}
        let inputName = event.target.name
        let inputValue = event.target.value
        obj[inputName]=inputValue;
        setformobj(obj)
    }
    let params = useParams()
    let paramsId = params.id

    useEffect(()=>{
        if(paramsId!=undefined){
            axios.get(`http://localhost:8080/admin/category/edit/${paramsId}`)
            .then((res)=>res.data)
            .then((finalRess)=>{
                console.log(finalRess.edit)
                let{CategoryName,CategoryImage,CategoryDec,CategoryStatus} =finalRess.edit
                let obj ={
                    CategoryName:CategoryName,
                     CategoryDec:CategoryDec,
                    categoryStatus:CategoryStatus
                }
                setformobj(obj)
                setpreview(`http://localhost:8080/uploads/category/${CategoryImage}`)
            })
        }
    },[paramsId])
    /* controlled component input value closed */
    let [getData,setData] = useState(false)
  let CategorySave =(event)=>{
    
    event.preventDefault()
    let formData = new FormData(event.target)
    let ApiUrl;
    if(paramsId===''){
      ApiUrl=`http://localhost:8080/admin/category/insert`
      if(ApiUrl.status==1){
         setData(true)
      }
    }
    else{
      ApiUrl = `http://localhost:8080/admin/category/update/${paramsId}`
      if(ApiUrl.status==1){
        setData(true)
     }
    }
    /* useEffect(()=>{
      if(getData){
        redirect('/add-category')
      }
    },[getData]) */
    axios.put(ApiUrl,formData)
    .then((ress)=>{
      console.log(ress.data)
      toast.success('edit successfully done..')
    })
   
      
       
  }
  
  return (
    <div>
       <div className='mx-8'>
       <h5>Home /Edit Parent Category</h5>
    </div>
    <section className='bg-slate-200 p-4 h-screen '>
        <div className='bg-white shadow-lg p-3 rounded'>
            <h3 className='font-bold text-[20px] rnd p-2'>Edit Category</h3>
            <form action="" onSubmit={CategorySave}>
                <label htmlFor="" className='block p-3'>Category Name</label>
                <input onChange={getValue} type="text" value={formobj.CategoryName} name='CategoryName'  placeholder='Category name' className='border w-[100%] p-2 rounded'/>
               <div className='grid grid-cols-2 gap-6'>
                <div>
                <label htmlFor="" className='block p-3'>Category Image</label>
                <input onChange={getImagePath} type="file" name='categoryImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
               
                </div>
                <div>
                  <img src={preview} alt=""  className='w-[100px] pt-3 cursor-pointer'/>
                </div>
               </div>

                <label htmlFor="" className='block p-3'>Category Description</label>
                 <textarea onChange={getValue} name="CategoryDec" value={formobj.CategoryDec} id="" className='w-[100%] p-2 border' placeholder='Category Description'/>

                
                 <div className='flex gap-3'> 
                 <h5 className='p-3'>Status:</h5>
                     <label htmlFor=""  className='mt-3'>Active</label>
                    <input onChange={getValue} type="radio" checked={formobj.categoryStatus==1 ? true : ''} name='categoryStatus' value={1}/>
                    <label htmlFor=""  className='mt-3'>DeActive</label>
                    <input onChange={getValue} type="radio" checked={formobj.categoryStatus==0 ? true : ''} name='categoryStatus' value={0}/>
                 </div>
                 <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Category</button>
            </form>

        </div>
        <ToastContainer />

     </section>
    </div>
  )
}
