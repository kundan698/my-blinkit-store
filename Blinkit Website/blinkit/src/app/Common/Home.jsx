'use client'
import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import DairyCarousel from '../CarouselFolder/DairyCarousel'
import TobaccoCarousel from '../CarouselFolder/TobaccoCarousel'
import SnacksCarousel from '../CarouselFolder/SnackCarousel'

export default function HomePage() {
    let [getGrocery,setGrocery] = useState([])
    let [path,setPath] =useState('')
    let findCatGrocery = ()=>{
         axios.get(`http://localhost:5050/website/grocery/view-category`)
         .then((ress)=>{
             return ress.data
         })
         .then((finalRess)=>{
             if(finalRess.status==1){
                 setGrocery(finalRess.data)
                 setPath(finalRess.path)
             }
         })
    }
    useEffect(()=>{
         findCatGrocery()
    },[])
  return (
    <div>
        <div className='max-w-[1320px] mx-auto'>
           <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2022-05/Group-33704.jpg" alt="" className='img-fluid'/>
        </div>
        <div className=' max-w-[1320px] mx-auto  grid grid-cols-[80%_auto]'>
            <div className='grid grid-cols-3 gap-5 mx-5'>
            <div >
               <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg" alt="" />
            </div>
            <div>
                <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/Pet-Care_WEB.jpg" alt="" />
            </div>
            <div>
                <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-03/babycare-WEB.jpg" alt="" />
            </div>
            </div>
            <div>
                
            </div>
        </div>
       <div className='w-[100%]'>
       <div className='max-w-[1320px] mx-auto grid grid-cols-10'>
           {getGrocery.length>=1 ? 
            getGrocery.map((items,index)=>{
                 return(
                    <Link href={`/grocery-category/${items.slug}`} key={index}>
                      <div className=''>
                      <img src={path+items.CategoryImage} alt="" />
                       </div>
                    </Link>
                 )
            })
           :
           'please wait a moment..'
           }
        </div>
       </div>
       <div className='max-w-[1320px] mx-auto'>
        <div className='mx-4'>
             <h4 className='text-[25px] p-4 font-bold'>Dairy, Bread & Eggs</h4>
        <DairyCarousel/>
        </div>
       </div>
       <div className='max-w-[1320px] mx-auto mt-5'>
        <div className='mx-4'>
             <h4 className='text-[25px] p-4 font-bold'>Rolling paper & tobacco</h4>
            <TobaccoCarousel/>
        </div>
       </div>

       <div className='max-w-[1320px] mx-auto mt-5'>
        <div className='mx-4'>
             <h4 className='text-[25px] p-4 font-bold'>Snacks & Munchies</h4>
            <SnacksCarousel/>
        </div>
       </div>
    </div>
  )
}

