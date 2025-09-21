'use client'
import { ContextBlinkit } from '@/app/ContextApi'
import axios from 'axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'animate.css';

export default function page() {
    let {Cart,setCart} = useContext(ContextBlinkit)

    let params = useParams()
    let slug = params.slug
    let [getProduct,setProduct] = useState([])
    let [getPath,setPath] = useState('')
    let [getMessage,setMessage] = useState([])
    let [getCat,setCat] = useState([])
    useEffect(()=>{
         axios.get(`http://localhost:5050/website/grocery/view-product/${slug}`)
         .then((ress)=>{
             return ress.data
         })
         .then((finalRess)=>{
             if(finalRess.status==1){
                 setProduct(finalRess.ProductData)
                 setCat(finalRess.CatData)
                 setPath(finalRess.path)
                 setMessage(finalRess.message)
             }
         })
    },[slug])
  /* let [getData,setData] = useState([])
  let GetGroceryData = ()=>{
     axios.get(`http://localhost:5050/website/grocery/view-category`)
     .then((ress)=>{
         return ress.data
     })
     .then((finalRess)=>{
         if(finalRess.status==1){
             setData(finalRess.data)

         }
     })
  }
  useState(()=>{
     GetGroceryData()
  },[]) */
  return (
    <div>
       <div className='w-[100%] shadow-lg p-2 bg-white'>
         <div className='max-w-[1320px] mx-auto'>
          
         </div>
       </div>
       <div className='max-w-[1320px] mx-auto  grid grid-cols-[20%_auto]'>
          <div className='border h-[400px] overflow-y-scroll p-4 rounded-lg'>

          </div>
            <div className='bg-white '>
               <div className=' p-4 mt-1 w-full flex justify-between'>
               <h5 className='text-[20px] font-bold'>
                {slug}
                
               </h5>
               <div className='flex gap-3'>
                 <p className='mt-2'>Sort by</p>
                 <select type="text" className='border rounded p-2 h-[40px] w-[300px]'>
                    <option value="" className=''>Relevance</option>
                    </select>
                </div> 
               </div>
                <div className='grid grid-cols-5 gap-2 bg-slate-50 p-4 overflow-y-scroll h-[500px]'>
                    {getProduct.length>=1 ? 
                     getProduct.map((items,index)=>{
                         return(
                           <>
                            
                            <ProductGroceryData items = {items} path={getPath} key={index} message={getMessage}/>
                           </>
                         )
                     })
                    :
                    'please wait a moment..'
                    }
                  
               </div>
            </div>
           
       </div>
       <ToastContainer />
    </div>
  )
}
let ProductGroceryData = ({items,path,message})=>{
    let {Cart,setCart} = useContext(ContextBlinkit)
    let checkProduct = Cart.filter((v)=>v.id==items._id)
    let [Qty,setQty] = useState(checkProduct.length==0 ? 1 : checkProduct[0].QTY)
    let CartData = ()=>{
         if(checkProduct.length==0){
             let obj ={
                QTY:1,
                ProductName:items.ProductName,
                ProductDescription:items.ProductDescription,
                ProductPrice:items.ProductPrice,
                ProductMRP:items.ProductMRP,
                ProductDiscount:items.ProductDiscount,
                ProductStock:items.ProductStock,
                ProductRatting:items.ProductRatting,
                ProductQuantity:items.ProductQuantity,
                ProductImage:path+items.ProductImage,
                ProductGallery:path+items.ProductGallery,
                id:items._id
             }
             setCart([...Cart,obj])
             toast.success('Product Added Successfully')
         }
        
    }
    useEffect(()=>{
        if(checkProduct.length==1){
            if(Qty>=1){
                let filterData = Cart.filter((value)=>{
                    if(value.id==items._id){
                        value['QTY'] = Qty
                    }
                    return value
                })
                setCart(filterData)
                
            }
            else{
                let checkData = Cart.filter((ele)=>ele.id!==items._id)
                setCart(checkData)
                toast.success('Product Removed Successfully')
            }
        }
    },[Qty])
     return(
        <div className='border p-4 mx-3 rounded-lg cursor-pointer  bg-white ' id='hvr'>
        <div>
          <img src={path+items.ProductImage} alt="" className='w-[200px] h-[150px]'/>
        </div>
        <div>
           <p className='text-[13px] text-neutral-600'>Uncle Chipps Spicy Treat Flavour Potato</p>
            <p className='text-[12px] mt-2'>48 g</p>
            <div className='flex justify-between text-center'>
              <p className='text-[14px] mt-2'>Rs.20</p>
              <div>
                {checkProduct.length==0 ?
                  <button type='button' onClick={CartData} className='adds'>Add</button>
                :
                <>
                 <div className=''>
                    <input type="number" className='border w-[50px] p-2' max={5} value={Qty} onChange={(event)=>setQty(event.target.value)}/>
                    <p className='text-[12px] text-green-900'>{message}</p>
                 </div>
                </>

                }
             
              </div>
            </div>
        </div>
    </div>
     )
}

