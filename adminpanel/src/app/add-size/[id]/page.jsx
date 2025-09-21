"use client"
import axios from 'axios'
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    let ApiSizeUrl;
   let SizeData =(event)=>{
     let SizeName=event.target.SizeName.value;
     let SizeStatus=event.target.SizeStatus.value;
     let TotalValue = {SizeName,SizeStatus}
     
     if(ParamsId==''){
        ApiSizeUrl=`http://localhost:8080/admin/size/insert`
     }
     else{
        ApiSizeUrl=`http://localhost:8080/admin/size/update/${ParamsId}`
     }
    axios.put(ApiSizeUrl,TotalValue)
    .then((response)=>{
        toast.success('Size updated successfully done...')
        console.log(response.data)
      
    })
    .catch((error)=>{
        toast.error('Oops data failed...')
    })
    event.preventDefault()
    
   }
   /* controlled component program */
    let [getSize,setSize] =useState({
        SizeName:'',
        SizeStatus:1
    })
    let SizeValue = (event)=>{
        let obj= {...getSize}
        let inputName = event.target.name
        let inputValue = event.target.value
        obj[inputName] = inputValue
        setSize(inputValue)
    }
    let params = useParams()
    let ParamsId = params.id
   useEffect(()=>{
    if(ParamsId!==undefined){
        axios.get(`http://localhost:8080/admin/size/edit/${ParamsId}`)
        .then((ress)=>ress.data)
        .then((finalress)=>{
            let{AddSize,AddStatus} = finalress.data
            let obj ={
                SizeName:AddSize,
                SizeStatus:AddStatus
            }
            setSize(obj)
           
        })
       
    }
   },[ParamsId])

   /* controlled component program closed */
  return (
    <div>
         <div className='mx-8'>
       <h5>Home / Edit Size</h5>
    </div>
    <section className='bg-slate-200 p-4 h-screen '>
        <div className='bg-white shadow-lg p-3 rounded'>
            <h3 className='font-bold text-[20px] rnd p-2'>Edit Size</h3>
            <form action="" onSubmit={SizeData}>
                <label htmlFor="" className='block p-3'>Size Name</label>
                <input onChange={SizeValue} value={getSize.SizeName} type="text" name='SizeName'  placeholder='Enter Size name xl,s...' className='border w-[100%] p-2 rounded'/>
                
               
                <div className='flex gap-3'>
                 <h5 className='p-3'>Status:</h5>
                     <p className='mt-3'>Active</p>
                    <input onChange={SizeValue} type="radio"  name='SizeStatus' checked={getSize.SizeStatus==1 ? 'Active' : 'DeActive'}/>
                    <p className='mt-3'>DeActive</p>
                    <input type="radio" onChange={SizeValue}  name='SizeStatus' checked={getSize.SizeStatus===0 ? 'Active' : 'DeActive'} value={0}/>
                 </div>
                <div>
                   
                    <div className='mt-3 p-2'>
                    
                       
                        <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg w-[100%]'>Add Size</button>
                    </div>
                </div>
                
                
                
            </form>

        </div>
        <ToastContainer/>

     </section>
    </div>
  )
}
