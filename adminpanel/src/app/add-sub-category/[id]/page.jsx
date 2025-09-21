"use client"
import axios from 'axios'

import { redirect, useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
  /* update data programming */
  let [getDatas,setDatas] = useState(false)
  let SubmitForm =(event)=>{
    let formData = new FormData(event.target)
    let ApiUrl;
    if(ParamsId===''){
      ApiUrl=`http://localhost:8080/admin/practice-subcat/insert`
    }
    else{
      ApiUrl=`http://localhost:8080/admin/practice-subcat/update/${ParamsId}`

    }
    
    axios.put(ApiUrl,formData)
    .then((ress)=>{
        if(ress.status==0){
          window.alert('Oops? Please Check Your Connection')
        }
        else{
          setDatas(true)
          toast.success('data updated successfully Done.')
        }
    })
    event.preventDefault()
  }
  useEffect(()=>{
    if(getDatas){
       redirect(`/view-sub-category`)
    }
  },[getDatas])
 

  /* update programming Closed */
  /* image Preview programming Start .. */
   let [preview,setPreview] = useState(`https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png`)
    let changeImage = (event)=>{
       let url = URL.createObjectURL(event.target.files[0])
       setPreview(url)
    }
  /* imageProgramming closed */
   
   /* parent category */
   let [getCat,setCat] = useState([])
   let viewCategory = ()=>{
     axios.get(`http://localhost:8080/admin/practice-subcat/view`)
     .then((ress)=>{
       return ress.data
     })
     .then((finalRess)=>{
       if(finalRess.status==1){
          setCat(finalRess.data)
       }
     })
   }
   /* Controlled Component Programming Start */
     let [getItem,setItem] = useState({
      subcategory:'',
      parentCategory:'',
      dec:'',
      subStatus:1

     })
     let onChangeData = (event)=>{
      let obj ={...getItem}
      let inputName = event.target.name;
      let inputValue = event.target.value;
      obj [inputName] = inputValue
      setItem(inputValue)

     }
     let params = useParams()
     let ParamsId = params.id
     useEffect(()=>{
      if(ParamsId!=undefined){
        axios.get(`http://localhost:8080/admin/practice-subcat/edit/${ParamsId}`)
        .then((ress)=>{
           return ress.data
        })
        .then((finalEdit)=>{
           let {SubCategoryName,ParentCategory,SubImage,SubDec,SubStatus} = finalEdit.data;
           let obj ={
            subcategory:SubCategoryName,
            parentCategory:ParentCategory,
            dec:SubDec,
            subStatus:SubStatus
           }
           setItem(obj)
           setPreview(`http://localhost:8080/uploads/subcat/${SubImage}`)
        })
      }
     },[ParamsId]) 
   /* Controlled Programming Closed */
   useEffect(()=>{
    viewCategory()
   },[])
   /* closed */
  
  
  return (
    <div>
        <div className='mx-8'>
       <h5>Home / Edit SubCategory</h5>
    </div>
    <section className='bg-slate-200 p-4 h-screen '>
        <div className='bg-white shadow-lg p-3 rounded'>
            <h3 className='font-bold text-[20px] rnd p-2'>Edit SubCategory</h3>
            <form action="" onSubmit={SubmitForm}>
                <label htmlFor="" className='block p-3'>Category Name</label>
                <input onChange={onChangeData} value={getItem.subcategory} type="text"   name='subcategory'  placeholder='Category name' className='border w-[100%] p-2 rounded'/>
                <div className='mt-5 text-slate-900'>
               <label htmlFor="" className='mt-5'>Select ParentCategory Name</label>
                 <select onChange={onChangeData} value={getItem.parentCategory} name="parentCategory"  id="" className='w-[100%] border p-3'  placeholder=''>
                  <option value="select One" className=''>--Select Category--</option>
                  
                  {getCat.length>=1 ?
                    getCat.map((items,index)=>{
                      return(
                        <option value={items._id} className=''>{items.CategoryName}</option>
                      )
                    })
                    :
                    ''
                   }
                  
                  </select>
               </div> 

                
                <div className='grid grid-cols-2 gap-5'>
                  <div>
                  <label htmlFor="" className='block p-3'>SubCategory Image</label>
                  <input type="file" onChange={changeImage} name='subcatImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
                  </div>
                  <div>
                    <img src={preview} alt=""  className='w-[100px] pt-3'/>
                  </div>


                </div>

                <label htmlFor="" className='block p-3'>Category Description</label>
                 <textarea onChange={onChangeData} value={getItem.dec} name="dec"   id="" className='w-[100%] p-2 border' placeholder='Category Description'/>

                
                 <div className='flex gap-3'> 
                 <h5 className='p-3'>Status:</h5>
                     <label htmlFor=""  className='mt-3'>Active</label>
                    <input onChange={onChangeData} checked={getItem.subStatus==1 ? true : ''} type="radio" name='subStatus'/>
                    <label htmlFor=""  className='mt-3'>DeActive</label>
                    <input onChange={onChangeData} checked={getItem.subStatus==0 ? true : ''} type="radio" name='subStatus'/>
                 </div>
                 <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add SubCategory</button>
            </form>

        </div>

        <ToastContainer />
        

     </section>
    </div>
  )
}
