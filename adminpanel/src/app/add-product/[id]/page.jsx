'use client'
import axios from 'axios'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    let SubmitForm = (event)=>{
        let FormProductData = new FormData(event.target)
        let ApiUrl;
        if(ParamsId===''){
            ApiUrl=`http://localhost:8080/admin/product/insert`
        }
        else{
            ApiUrl = `http://localhost:8080/admin/product/update/${ParamsId}`
        }
        axios.put(ApiUrl,FormProductData)
        .then((ress)=>{
            toast.success('Product updated Successfully...')
            console.log(ress.data)
        })
        .catch((error)=>{
            toast.error('Oops update failed...')
        })
        event.preventDefault()
        
    }

    /* image Preview */
     let [preview,setpreview] = useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
     let imageChange =(event)=>{
        let getUrl = URL.createObjectURL(event.target.files[0])
        setpreview(getUrl)
     }
    /* image preview closed */
    /* controlled component */
     let [getProduct,setProduct] = useState({
        ProductName:'',
        ProductDec1:'',
        ProductDec2:'',
        categoryStatus:1

     })
     let ChangeData = (event)=>{
      let object={...getProduct}
        let inputName = event.target.name;
        let inputValue=event.target.value
        object[inputName] = inputValue;
        setProduct(inputValue)
     }
    
     /* dynamic id by using params */
     let params = useParams()
     let ParamsId=params.id
     
     useEffect(()=>{
        if(ParamsId!=undefined){
            axios.get(`http://localhost:8080/admin/product/edit/${ParamsId}`)
            .then((ress)=>ress.data)
            .then((finaless)=>{
                let {ProductName,ProductDec1,ProductDec2,ProductImage,ProductStatus} = finaless.data
                let object ={
                    ProductName:ProductName,
                    ProductDec1:ProductDec1,
                    ProductDec2:ProductDec2,
                    categoryStatus:ProductStatus
                }
                setProduct(object)
                setpreview(`http://localhost:8080/uploads/product/${ProductImage}`)
            })
        }
     },[ParamsId])

    /* closed  program*/
    
  return (
    <div>
    <div className='mx-8'>
    <h5>Home / Edit Product</h5>
 </div>
 <section className='bg-slate-200 p-4 h-screen '>
     <div className='bg-white shadow-lg p-3 rounded'>
         <h3 className='font-bold text-[20px] rnd p-2'>Edit Product</h3>
         <form action="" onSubmit={SubmitForm}>
             <label htmlFor="" className='block p-3'>Product Name</label>
             <input type="text" name='ProductName' onChange={ ChangeData} value={getProduct.ProductName} placeholder='Product name' className='border w-[100%] p-2 rounded'/>
             <div className='flex gap-4 pt-4'>
                <div>
                <label htmlFor="" className='block p-3'>Product Image</label>
                <input onChange={imageChange}  type="file" name='productImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
                </div>
                <div>
                    <img src={preview} alt="" width={100} className='mt-3'/>
                </div>
             </div>

             <label htmlFor="" className='block p-3'>Product Description</label>
              <textarea name="ProductDec1" onChange={ ChangeData} value={getProduct.ProductDec1}  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>
              <label htmlFor="" className='block p-3'>Short Description</label>
              <textarea name="ProductDec2" onChange={ ChangeData} value={getProduct.ProductDec2}  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>

             
              <div className='flex gap-3'> 
              <h5 className='p-3'>Status:</h5>
                  <label htmlFor=""  className='mt-3'>Active</label>
                 <input type="radio" onChange={ ChangeData} checked={getProduct.categoryStatus==1 ? true : ''} name='categoryStatus' value={1}/>
                 <label htmlFor=""  className='mt-3'>DeActive</label>
                 <input type="radio" onChange={ ChangeData} checked={getProduct.categoryStatus==0 ? true : ''}  name='categoryStatus' value={0}/>
              </div>
              <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Product</button>
         </form>

     </div>
     <ToastContainer/>

  </section>
   </div>
  )
}
