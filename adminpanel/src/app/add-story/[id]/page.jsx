'use client'
import axios from 'axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function page() {
   
    /* image preview start.... */
    let[preview,setpreview]=useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
    let [BannerImage,setBannerImage]=useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
    /* let BannerFunction = (event)=>{
        let http_url=URL.createObjectURL(event.target.files[0])
        setBannerImage(http_url)
    } */
    let setPreviewImage = (event)=>{
        let url = URL.createObjectURL(event.target.files[0])
        setpreview(url)
    }

    /* image preview program closed..... */
    /* Edit Programing Start with the help of Controlled Component.. */
    let [Edit,setEdit]=useState({
        Storyname:'',
        StoryDec:'',
        storyStatus:1

    })
    let editData = (event)=>{
        let object ={...Edit}
        let inputName=event.target.name
        let inputValue=event.target.value
        object[inputName] = inputValue
        setEdit(inputValue)

    }
    let params = useParams()
    let paramsId = params.id
    useEffect(()=>{
        if(paramsId!=undefined){
            axios.get(`http://localhost:8080/admin/story/edit/${paramsId}`)
            .then((ress)=>ress.data)
            .then((finalRess)=>{
                let{StoryName,StoryImage,StoryDec,StoryStatus}=finalRess.data
                let obj={
                    Storyname:StoryName,
                   StoryDec:StoryDec,
                 storyStatus:StoryStatus
                }
                setEdit(obj)
                setpreview(`http://localhost:8080/uploads/story/${StoryImage}`)
            })
        }
    },[paramsId])


    /* Edit Programing Closed with the help of Controlled Component.. */

    /* insert with update */
    let Apiurl ;
    let Storysubmit = (event)=>{
      
        let formData = new FormData(event.target)
       
        if(paramsId===''){
           Apiurl=(`http://localhost:8080/admin/story/insert`)
        }
        else{
            Apiurl=(`http://localhost:8080/admin/story/update/${paramsId}`)
            
        }
        axios.put(Apiurl,formData)
        .then((ress)=>{
            console.log(ress.data)
            toast.success('Story Updated Successfully...')
           
        })
        .catch((error)=>{
            toast.error('Oops Failed..')
        })
        event.preventDefault()
        
    }
  return (
    <div>
    <div className='mx-8'>
    <h5>Home / Story</h5>
 </div>
 <section className='bg-slate-200 p-4 h-screen '>
     <div className='bg-white shadow-lg p-3 rounded'>
         <h3 className='font-bold text-[20px] rnd p-2'>Story Name</h3>
         <form action="" onSubmit={Storysubmit}>
             <label htmlFor="" className='block p-3'>Story Name</label>
             <input onChange={editData} value={Edit.Storyname}  type="text"  name='Storyname'  placeholder='Story name' className='border w-[100%] p-2 rounded'/>
            <div className='grid grid-cols-2 gap-6'>
             <div>
             <label htmlFor="" className='block p-3'> Image</label>
             <input onChange={setPreviewImage}  type="file" name='storyImage1'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
            
             </div>
             <div>
                <img src={preview} alt="" width={100} className='pt-3'/>
             </div>
             <div>
              {/*  <img src={preview} alt=""  className='w-[100px] pt-3 cursor-pointer'/> */}
             </div>
            </div>
            <div className='grid grid-cols-2 gap-6'>
                 
             {/* <div>
             <label htmlFor="" className='block p-3'>Banner Image</label>
             <input onChange={BannerFunction} type="file" name='storyImage2'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
            
             </div> */}
             {/* <div>
               <img src={BannerImage} alt="" width={100}  className='w-[100px] pt-3 cursor-pointer'/>
             </div> */}
            </div> 
 
             <label htmlFor="" className='block p-3'>Category Description</label>
              <textarea onChange={editData} value={Edit.StoryDec} name="StoryDec"  id="" className='w-[100%] p-2 border' placeholder='Story Description'/>

             
              <div className='flex gap-3'> 
              <h5 className='p-3'>Status:</h5>
                  <label htmlFor=""  className='mt-3'>Active</label>
                 <input onChange={editData} type="radio" checked={Edit.storyStatus==1 ? true : ''}  name='storyStatus' value={1}/>
                 <label htmlFor=""  className='mt-3'>DeActive</label>
                 <input onChange={editData}  type="radio" checked={Edit.storyStatus==0 ? true : ''} name='storyStatus' value={0}/>
              </div>
              <button type='submit' title='Add Story' className='bg-slate-900 text-white p-2 rounded-lg'>Add Story</button>
              <Link href={'/view-story'}>
              <button type='button' title='View story' className='bg-purple-700 text-white p-2 mx-4 rounded-lg'>View Story</button>
              </Link>
         </form>

     </div>
     <ToastContainer/>
     
  </section>
 </div>
  )
}
