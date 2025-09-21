'use client'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    let [preview,setPreview] = useState(``)
    let imagePreview = (event)=>{
         let url = URL.createObjectURL(event.target.files[0])
         setPreview(url)
    }
    let [getGallery,setGallery] = useState(``)
    let GalleryFunction = (event)=>{
         setGallery(Array.from(event.target.files))
    }
    const [getSnack,setSnack] = useState([])
    let findSnack = ()=>{
         axios.get(`http://localhost:5050/admin/snacks-product/view-cat`)
         .then((ress)=>{
             return ress.data
         })
         .then((finalRess)=>{
             if(finalRess.status==1){
                 setSnack(finalRess.data)
                
             }
         })
    }
    useEffect(()=>{
         findSnack()
    },[])
    let [getSub,setSub] = useState([])
    let findSubCat = (id)=>{
         axios.get(`http://localhost:5050/admin/snacks-product/snack-sub/${id}`)
         .then((ress)=>{
             return ress.data
         })
         .then((finalRess)=>{
             if(finalRess.status==1){
                setSub(finalRess.data) 
                toast.success('data change')
             }
         })
    }

    let insertsnackProduct = (event)=>{
         event.preventDefault()
         let formData = new FormData(event.target)
         axios.post(`http://localhost:5050/admin/snacks-product/insert`,formData)
         .then((ress)=>{
             console.log(ress.data)
             toast.success(ress.data.message)
         })
    }
  return (
     <div>
            <div className='mx-8'>
            <h5>Home / Add Product</h5>
         </div>
         <section className='bg-slate-200 p-4 h-screen '>
             <div className='bg-white shadow-lg p-3 rounded'>
                 <h3 className='font-bold text-[20px] rnd p-2'>Add Dairy Product</h3>
                 <form action="" onSubmit={insertsnackProduct}>
                     <label htmlFor="" className='block p-3'>Product Name</label>
                     <input type="text" name='ProductName'  placeholder='Product name' className='border w-[100%] p-2 rounded'/>
                     <div>
                     <label htmlFor="" className='block p-3'>Product Description</label>
                      <textarea name="ProductDescription"  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>
                      <label htmlFor="" className='block p-3'>Short Description</label>
                      <textarea name="ProductShortDescription"  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>
                      <label htmlFor="">Select Parent Category</label>
                        <select onChange={(event)=>findSubCat(event.target.value)} name="ProductParentCategory" id="" className='border w-[100%] p-2'>Select Parent Category
                          <option  value="">--select--</option>
                          {getSnack.map((items,index)=>{
                            return(
                              <option value={items._id} key={index}>{items.CategoryName}</option>
                            )
                          })}
                          
                        </select>
                       </div>
                       <div className='mt-5'>
                        <label htmlFor="">Select Sub Category</label>
                        <select name="ProductSubCategory" id="" className='border w-[100%] p-2'>Select Sub Category
                          <option>--select--</option>
                          {getSub.map((element,index)=>{
                            return(
                              <option value={element._id} key={index}>{element.SubCategoryName}</option>
                               
                            )
                          })}
                          
                        </select>
                       </div>
                       
                     <div className='grid grid-cols-2 gap-4'>
                       <div>
                       <label htmlFor="" className='block p-3'>Product Image</label>
                       <input onChange={imagePreview} type="file" name='ProductImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
                       </div>
                       <div>
                        <img src={preview} alt="" width={100} className='pt-6'/>
                       </div>
                     </div>
                     <div className='grid grid-cols-2 gap-4'>
                       <div>
                       <label htmlFor="" className='block p-3'>Product Image Gallery</label>
                       <input multiple onChange={GalleryFunction} type="file" name="ProductGallery"  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
                       </div>
                       <div>
                        <img src={getGallery} alt="" width={100} className='pt-6'/>
                       </div>
                     </div>
                      <div className='flex gap-5 mb-8'>
                       <div>
                        <label htmlFor="">ProductPrice</label>
                        <input type="text" name='ProductPrice' className='w-[100%] p-2 border' placeholder='4000'/>
                       </div>
                       <div>
                        <label htmlFor="">ProductMRP</label>
                        <input type="text" name='ProductMRP' className='w-[100%] p-2 border' placeholder='4000'/>
                       </div>
                       
                      </div>
        
                      <div className='flex gap-5 mb-8'>
                       <div>
                        <label htmlFor="">ProductQuantity</label>
                        <input type="text" name='ProductQuantity' className='w-[100%] p-2 border' placeholder='4000'/>
                       </div>
                       <div>
                        <label htmlFor="">ProductRatting</label>
                        <input type="text" name='ProductRatting' className='w-[100%] p-2 border' placeholder='4000'/>
                       </div>
                       
                      </div>
                      <div className='flex gap-5 mb-8'>
                       <div>
                        <label htmlFor="">ProductStock</label>
                        <input type="text" name='ProductStock' className='w-[100%] p-2 border' placeholder='4000'/>
                       </div>
                       <div>
                        <label htmlFor="">ProductDiscount</label>
                        <input type="text" name='ProductDiscount' className='w-[100%] p-2 border' placeholder='4000'/>
                       </div>
                       
                      </div>
                      
                      <div className='flex gap-3'> 
                      <h5 className='p-3'>Status:</h5>
                          <label htmlFor=""  className='mt-3'>Active</label>
                         <input type="radio" name='ProductStatus' value={1}/>
                         <label htmlFor=""  className='mt-3'>DeActive</label>
                         <input type="radio" name='ProductStatus' value={10}/>
                      </div>
                      <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Product</button>
                 </form>
        
             </div>
             
          <ToastContainer/>
          </section>
           </div>
  )
}
