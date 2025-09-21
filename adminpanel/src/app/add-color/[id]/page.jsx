"use client"
import axios from 'axios'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    
    let ColorInsert =(event)=>{
        let ApiUrl;
        let FormColor = new FormData(event.target)
        
        if(ParamId===''){
            ApiUrl=`http://localhost:8080/admin/color/insert`
        }
        else{
            ApiUrl=`http://localhost:8080/admin/color/update/${ParamId}`
        }
        axios.put(ApiUrl,FormColor)
        .then((response)=>{
            toast.success('color updated Successfully..')
            console.log(response.data)
        })
        event.preventDefault()
        
    }
    /* color controlled component */
    let [getColor,setColor] = useState({
        colorName:'',
        colorCode:'',
        colorInsert:'',
        colorStatus:1

    })
     let getColorValue = (event)=>{
        let obj ={...getColor};
        let inputName = event.target.name;
        let inputValue = event.target.value;
        obj[inputName]=inputValue
         setColor(obj) 
    } 
    let params = useParams()
    let ParamId = params.id
    useEffect(()=>{
        if(ParamId!=undefined){
            axios.get(`http://localhost:8080/admin/color/edit/${ParamId}`)
            .then((ress)=>ress.data)
            .then((finalres)=>{
                let{ColorName,ColorCode, ColorInsert,ColorStatus} = finalres.data
                let obj={
                    colorName:ColorName,
                    colorCode:ColorCode,
                    colorInsert:ColorInsert,
                    colorStatus:ColorStatus
                }
                setColor(obj)
            })
        }
    },[ParamId])
    /* color controlled closed program */
  return (
    <>
     <div className='mx-8'>
       <h5>Home /Edit Color</h5>
    </div>
     <section className='bg-slate-200 p-4 h-screen '>
        <div className='bg-white shadow-lg p-3 rounded'>
            <h3 className='font-bold text-[20px] rnd p-2 text-center'>Add New Color</h3>
            <form action="" onSubmit={ColorInsert}>
                <label htmlFor="" className='block p-3'>Color Name</label>
                <input type="text" name='colorName' onChange={ getColorValue} value={getColor.colorName}  placeholder='Enter color name' className='border w-[100%] p-2 rounded'/>
                <label htmlFor="" className='block p-3'>Color Code</label>
                <input type="text" onChange={ getColorValue} name='colorCode' value={getColor.colorCode}  placeholder='#ffff' className='border w-[100%] p-2 rounded'/>
                <div>
                    <p className='p-3'>Color Pick</p>
                    <input type="color" name='colorInsert' onChange={ getColorValue} value={getColor.colorInsert}  placeholder='select your color' className=' cursor-pointer  rounded  mx-2'/>
                </div>
                <div className='flex gap-3'>
                 <h5 className='p-3'>Status:</h5>
                     <p className='mt-3'>Active</p>
                    <input type="radio" onChange={ getColorValue} checked={getColor.colorStatus==1 ? true : false}  name='colorStatus' value={1}/>
                    <p className='mt-3'>DeActive</p>
                    <input type="radio"  name='colorStatus' onChange={ getColorValue} value={0} checked={getColor.colorStatus==0 ? true : false}/>
                 </div>
                <div>
                   
                    <div className='mt-3 p-2'>
                    
                       
                       
                        <p className='p-2 text-gray-500'>If you don't know the color code. drop the image here to get the color code.</p>
                        <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg w-[100%]'>Add Color</button>
                    </div>
                </div>
                
                
                
            </form>
        
        </div>
        <ToastContainer/>

     </section>
    </>
   
  )
}
