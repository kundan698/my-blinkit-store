'use client'
import axios from 'axios'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
    let submitForm = (event)=>{
        let sliderData = new FormData(event.target)
        let ApiUrl ;
        if(ParamsId===''){
            ApiUrl = `http://localhost:8080/admin/slider/insert`
        }
        else{
            ApiUrl=`http://localhost:8080/admin/slider/update/${ParamsId}`
        }
        
        axios.put(ApiUrl,sliderData)
        .then((ress)=>{
            toast.success('Slider data updated successfully..')
            console.log(ress.data)
        })
        .catch((error)=>{
            toast.error('Oops updated failed')
            console.log(error)
        })
        event.preventDefault()
       
    }
    
    /* set preview image */
    let [preview,setpreview]=useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
    let EditImage = (event)=>{
        let getUrl = URL.createObjectURL(event.target.files[0])
        setpreview(getUrl)
    }
    /* closed setpreview  */
    /* controlled component */
     let [getVaue,setValue] = useState({
        ProductName:'',
        sliderDec1:'',
        sliderDec2:'',
        sliderStatus:1


     })
     let getSliderValue = (event)=>{
        let obj ={...getVaue}
        let inputName=event.target.name
        let inputValue =event.target.value
        obj[inputName] = inputValue
        setValue(obj)
     }
     let params = useParams()
     let ParamsId = params.id
    
     useEffect(()=>{
        if(ParamsId!=undefined){
            axios.get(`http://localhost:8080/admin/slider/edit/${ParamsId}`)
            .then((ress)=>ress.data)
           
            .then((finalRes)=>{
                let{SliderName,SliderHead1,SliderHead2,SliderStatus,SliderImage} = finalRes.data
                
                let obj ={
                    ProductName:SliderName,
                    sliderDec1:SliderHead1,
                    sliderDec2:SliderHead2,
                    sliderStatus:SliderStatus
                }
                setValue(obj)
                setpreview(`http://localhost:8080/uploads/slider/${SliderImage}`)
            })
        }
     },[ParamsId])
    /* controlled component closed */
   
   

  return (
    <div>
    <div className='mx-8'>
    <h5>Home /Edit Slider Details</h5>
 </div>
 <section className='bg-slate-200 p-4 h-screen '>
     <div className='bg-white shadow-lg p-3 rounded'>
        
         <form action="" onSubmit={submitForm}>
             <label htmlFor="" className='block p-3'>Slider Name</label>
             <input onChange={getSliderValue} type="text" name='ProductName' value={getVaue.ProductName}  placeholder='Product name' className='border w-[100%] p-2 rounded'/>
             <div className='grid grid-cols-2 gap-4 pt-3'>
                <div>
                <label htmlFor="" className='block p-3'>Slider Image</label>
             <input type="file" onChange={EditImage} name='sliderImage'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>

                </div>
                <div>
                    <img src={preview} alt=""  width={100}/>
                </div>
             </div>
             <label htmlFor="" className='block p-3'>Heading</label>
              <textarea name="sliderDec1"  onChange={getSliderValue} value={getVaue.sliderDec1}  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>
              <label htmlFor="" className='block p-3'>Sub heading</label>
              <textarea name="sliderDec2"  onChange={getSliderValue} value={getVaue.sliderDec2}  id="" className='w-[100%] p-2 border' placeholder='Product Description'/>

             
              <div className='flex gap-3'> 
              <h5 className='p-3'>Status:</h5>
                  <label htmlFor=""  className='mt-3'>Active</label>
                 <input type="radio"  onChange={getSliderValue} checked={ getVaue.sliderStatus==1 ? true : ''} name='sliderStatus' value={1}/>
                 <label htmlFor=""  className='mt-3'>DeActive</label>
                 <input type="radio"  onChange={getSliderValue} name='sliderStatus'checked={ getVaue.sliderStatus==0 ? true : ''} value={0}/>
              </div>
              <button type='submit' className='bg-slate-900 text-white p-2 rounded-lg'>Add Slider</button>
         </form>

     </div>
     
      <ToastContainer/>
  </section>
   </div>
  )
}
