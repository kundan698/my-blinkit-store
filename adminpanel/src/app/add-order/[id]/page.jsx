'use client'
import axios from 'axios'
import Link from 'next/link';
import { redirect, useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';



export default function page() {
  let [getCat,setCat] = useState([])
   let viewCategoryData = ()=>{
      axios.get(`http://localhost:8080/admin/order-practice/view-cat`)
      .then((ress)=>{
        return ress.data
      })
      .then((finalRess)=>{
         if(finalRess.status==1){
           let data = finalRess.data
           setCat(data)

         }
      })

   }
   /* subCatData programming start */
   let [getValue,setValue] = useState([])
     let subCatData =(id)=>{
       axios.get(`http://localhost:8080/admin/order-practice/view-sub/${id}`)
       .then((ress)=>{
        return ress.data
       })
       .then((finalRess)=>{
        if(finalRess.status==1){
          setValue(finalRess.data)
        }
       })
     }
   /* subCat Data programming closed */

   /* Color Data programming start */
    let [getColor,setColor] = useState([])
     let ColorData =()=>{
        axios.get(`http://localhost:8080/admin/order-practice/order-color`)
        .then((ress)=>{
          return ress.data
        })
        .then((finalRess)=>{
          if(finalRess.status==1){
            setColor(finalRess.data)
          }
        })
     }
   /* Program Closed */

   /* image preview programming start */
     let [preview,setPreview] = useState(`https://upload.wikimedia.org/wikipedia/commons/e/ea/No_image_preview.png`)
     let changeImage = (event)=>{
        let url = URL.createObjectURL(event.target.files[0])
        setPreview(url)
     }
   /* program closed */
   /* Order image gallery Data programming start */
     let [getGallery,setGallery] = useState(`https://upload.wikimedia.org/wikipedia/commons/e/ea/No_image_preview.png`)
     let changeGallery =(event)=>{
       setGallery(Array.from(event.target.files))
     }
   /* programming closed */
    let [order,setOrder] = useState(false)

   let insertOrder = (event)=>{
    let formData = new FormData(event.target)
    let Api;
    if(ParamsId===''|| ParamsId===undefined){
      Api=`http://localhost:8080/admin/order-practice/insert`
    }
    else{
      Api=`http://localhost:8080/admin/order-practice/update/${ParamsId}`
    }
    event.preventDefault()
    
      axios.put(Api,formData)
      .then((ress)=>{
         if(ress.status==0){
          window.alert('please check your connection..')
         }
         else{
          setOrder(true)
         }
      })
   }
   useEffect(()=>{
     if(order){
      redirect('/view-order')
     }
   },[order])


   useEffect(()=>{
     viewCategoryData()
     ColorData()
     
   },[])
   /* image preview programming */
        
   /* image programming closed */

     /* edit programming start  */
      let [getEdit,setEdit]=useState({
        OrderName:'',
        OrderDescription:'',
        
        SubCategory:'',
        OrderPrice:'',
        OrderMrp:'',
        OrderColorMulti:'',
        OrderStatus:1

      })
      let ChangeValue = (event)=>{
         let obj ={...getEdit}
         let inputName=event.target.name;
         let inputValue=event.target.value;
         obj[inputName] = inputValue
         setEdit(inputValue)
      }
      let params = useParams()
      let ParamsId = params.id
      useEffect(()=>{
        if(ParamsId!=undefined){
         axios.get(`http://localhost:8080/admin/order-practice/edit/${ParamsId}`)
         .then((ress)=>{
          return ress.data
         })
         .then((finalRess)=>{
            if(finalRess.status==1){
              let{OrderName,OrderDescription,SubCategory,OrderPrice,OrderMrp,OrderColorMulti,OrderStatus,OrderImage} = finalRess.data
              
              let obj ={
                OrderName:OrderName,
                OrderDescription:OrderDescription,
                SubCategory:SubCategory,
                OrderPrice:OrderPrice,
                OrderMrp:OrderMrp,
                OrderColorMulti:OrderColorMulti,
                OrderStatus:OrderStatus
      
              }
              setEdit(obj)
              setPreview(`http://localhost:8080/uploads/order/${OrderImage}`)
              
            }
         })
        }
      },[ParamsId])
     /* edit programming closed */

   

   
  return (
    <div>
    <div className='mx-8'>
    <h5>Home / Add Order</h5>
 </div>
 <section className='bg-slate-200 p-4 h-screen '>
     <div className='bg-white shadow-lg p-3 rounded'>
         <h3 className='font-bold text-[20px] rnd p-2'>Add Order</h3>
         <form action="" onSubmit={insertOrder}>
             <label htmlFor="" className='block p-3'>Order Name</label>
             <input onChange={ChangeValue} value={getEdit.OrderName} type="text" name='OrderName'  placeholder='Order name' className='border w-[100%] p-2 rounded'/>
             <div>
             <label htmlFor="" className='block p-3'>Order Description</label>
              <textarea onChange={ChangeValue} value={getEdit.OrderDescription} name="OrderDescription"  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>
                <div className='flex  justify-center gap-10'>
                   <div className='mt-5'>
                   <label className='block' htmlFor="">Select Parent Category</label>
                <select   onChange={(event)=>subCatData(event.target.value)} name="ParentCategory" id="" className='border w-[300px] p-2'>Select Parent 
                  Category
                  <option value="">--select--</option>
                  {getCat.length>=1 ?
                   getCat.map((items)=>{
                    return(
                      <option value={items._id}>{items.CategoryName}</option>
                    )
                   })
                  :
                  'please check your connection'
                  }
                  
                  
                </select>
                   </div>
                   <div className='mt-5'>
                <label className='block' htmlFor="">Select Sub Category</label>
                <select onChange={ChangeValue} value={getEdit.SubCategory} name="SubCategory" id="" className='border w-[300px] p-2'>Select Sub 
                    Category
                    <option value="">--select--</option>
                    {getValue.length>=1 ?
                     getValue.map((items)=>{
                       console.log(items)
                       return(
                        <option value={items._id}>{items.SubCategoryName}</option>
                                                                          
                       )
                     })
                    :
                    'please check your Connection'
                    }
                   
                    
                  
                </select>
               </div>
                </div>
              
               </div>
               
               
             <div className='grid grid-cols-2 gap-4'>
               <div>
               <label htmlFor="" className='block p-3'>Order Image</label>
               <input onChange={changeImage} type="file" name='OrderImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
               </div>
               <div>
                <img src={preview} alt="" width={100} className='pt-6'/>
               </div>
             </div>
             <div className='grid grid-cols-2 gap-4'>
               <div>
               <label htmlFor="" className='block p-3'>Order Image Gallery</label>
               <input onChange={changeGallery} multiple  type="file" name="OrderImageGallery"  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
               </div>
               <div>
                <img src={getGallery}  alt="" width={100} className='pt-6'/>
               </div>
             </div>
               <div>
                <label htmlFor="">Price</label>
                <input onChange={ChangeValue} value={getEdit.OrderPrice} type="text" name='OrderPrice' className='w-[100%] p-2 border' placeholder='4000'/>
               </div>
               <div>
                <label htmlFor="">MRP</label>
                <input onChange={ChangeValue} value={getEdit.OrderMrp} type="text" name='OrderMrp' className='w-[100%] p-2 border' placeholder='6000'/>
               </div>

               <div className='flex gap-8'>
                
                <div>
                  <label htmlFor="">Select Color</label>
                  <select onChange={ChangeValue} value={getEdit.OrderColorMulti} multiple name="OrderColorMulti[]" id=""  className='border w-[100%] p-2 '>
                  <option value="">--select--</option>
                    {getColor.length>=1 ?
                     getColor.map((element)=>{
                       return(
                        <option value={element._id}>{element.ColorName}</option>
                       )
                     })
                    :
                    'please check your connection'
                  }
                   
                  </select>
                </div>
               </div>
               
             
              <div className='flex gap-3'> 
              <h5 className='p-3'>Status:</h5>
                  <label htmlFor=""  className='mt-3'>Active</label>
                 <input onChange={ChangeValue} checked={getEdit.OrderStatus} type="radio" name='OrderStatus' value={1}/>
                 <label htmlFor=""  className='mt-3'>DeActive</label>
                 <input onChange={ChangeValue} checked={getEdit.OrderStatus} type="radio" name='OrderStatus' value={10}/>
              </div>
              <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Order</button>
              <Link href={'/view-order'}>
              <button type='submit' className='bg-purple-800 text-center mx-10  text-white p-2 rounded-lg'>View Order</button>
              </Link>
         </form>

     </div>
     
 
  </section>
   </div>
  )
}
