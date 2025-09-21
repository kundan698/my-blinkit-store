'use client'
import React, { useEffect, useState } from 'react'
import { AiOutlineDashboard } from "react-icons/ai";
import { navList } from './NavList';
import Link from 'next/link';
import { IoSettingsOutline } from "react-icons/io5";
import { MdInvertColors } from "react-icons/md";

import { useSelector } from 'react-redux';

export default function Sidebar() {
   /* let token = useSelector((store)=>{
    return store.loginReducer.token
  }) 
    console.log(token) 

   useEffect(()=>{
    if(token===undefined ||token===""){
      redirect('/')
    }
  })  */
 
    let [openMenu,setOpenMenu]=useState(-1)
  return (
    <div className=''>
        <div className='h-screen blinkit  p-2 overflow-scroll '>
           <div className='text-white bds'>
           <div className='stcks'>
           <h3 className='text-[18px] p-2 text-center'>Blinkit Admin</h3>
           </div>
          
           </div>
           <div className='text-white flex  p-2'>
             <h5 className='mt-1 mx-4 text-[18px]'><AiOutlineDashboard /></h5> 
            <Link href={'/dashboard'}>Dashboard</Link>
           </div>
           <div className='text-white flex  p-2'>
             <h5 className='mt-1 mx-4 text-[18px]'><IoSettingsOutline  className='setting'/></h5> 
            <Link href={'/profile'}>Profile</Link>
           </div>
           <div className='text-white text-center mt-2 text-[14px]'>
              <h5>Ecommerce Components</h5>
           </div>
             {navList.map((items,index)=>{
                return(
                <div className='text-white mx-5 mt-2 text-[14px] font-normal'>
                     <h3 className='p-1 cursor-pointer' onClick={()=> setOpenMenu(index)}>{items.navName}</h3>
                     <div className='bt'>
                     
                     </div>
                     {items.subMenu.length>1 ? 
                     <ul className={openMenu==index ? 'motion ' : 'hidden'} >
                        {items.subMenu.map((sItems)=>{
                            return(
                              
                                <div className='flex'>
                                  <li>
                                   
                                  <Link className='flex gap-3' href={sItems.link}>{sItems.navIcon} {sItems.navName}</Link>

                                
                                </li>
                                </div>

                                
                                
                            )
                        })}
                    
                   
                     </ul>
                  :
                  ''
                    }
                 
               </div>
                )
             })}
            
             <Link href={'/order'} className=' text-[14px] text-white mx-5  mt-4'>Order</Link>
            
          

        </div>
    </div>
  )
}
