'use client'
import axios from 'axios'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React, { useEffect, useState } from 'react'

export default function page() {
    let [getStory,setStory] = useState(false)

    let Storysubmit = (event)=>{
        event.preventDefault()
        let formData = new FormData(event.target)
        axios.post('http://localhost:8080/admin/story/insert',formData)
        .then((ress)=>{
            if(ress.status==0){
                window.alert('Oops Check your Connection')
            }
            else{
                setStory(true)
            }
        })
    }
    useEffect(()=>{
        if(getStory){
            redirect('/view-story')
        }
    },[getStory])
    /* image preview start.... */
    let[preview,setpreview]=useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
    let [BannerImage,setBannerImage]=useState('https://upload.wikimedia.org/wikipedia/commons/d/dc/No_Preview_image_2.png')
    let BannerFunction = (event)=>{
        let http_url=URL.createObjectURL(event.target.files[0])
        setBannerImage(http_url)
    }
    let setPreviewImage = (event)=>{
        let url = URL.createObjectURL(event.target.files[0])
        setpreview(url)
    }

    /* image preview program closed..... */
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
             <input  type="text"  name='Storyname'  placeholder='Story name' className='border w-[100%] p-2 rounded'/>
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
                 
             <div>
             <label htmlFor="" className='block p-3'>Banner Image</label>
             <input onChange={BannerFunction} type="file" name='storyImage2'  placeholder='choose the file' className='border w-[100%] p-2 rounded'/>
            
             </div>
             <div>
               <img src={BannerImage} alt="" width={100}  className='w-[100px] pt-3 cursor-pointer'/>
             </div>
            </div>

             <label htmlFor="" className='block p-3'>Category Description</label>
              <textarea  name="StoryDec"  id="" className='w-[100%] p-2 border' placeholder='Story Description'/>

             
              <div className='flex gap-3'> 
              <h5 className='p-3'>Status:</h5>
                  <label htmlFor=""  className='mt-3'>Active</label>
                 <input  type="radio"  name='storyStatus' value={1}/>
                 <label htmlFor=""  className='mt-3'>DeActive</label>
                 <input  type="radio"  name='storyStatus' value={0}/>
              </div>
              <button type='submit' title='Add Story' className='bg-slate-900 text-white p-2 rounded-lg'>Add Story</button>
              <Link href={'/view-story'}>
              <button type='button' title='View story' className='bg-purple-700 text-white p-2 mx-4 rounded-lg'>View Story</button>
              </Link>
         </form>

     </div>
     
     
  </section>
 </div>
  )
}
