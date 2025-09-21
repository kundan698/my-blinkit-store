'use client'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import axios from 'axios';
import Link from 'next/link';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';

export default function page() {
    let [allIds,setAllids] = useState([])
    let [getSlider,setSlider]=useState([])
    let [path,setpath]=useState([])
    let Sliderdata = ()=>{
        axios.get(`http://localhost:8080/admin/slider/view`,{params:searchSlider})
        .then((ress)=>{
            return ress.data
        })
        .then((finalres)=>{
            console.log(finalres)
            if(finalres.status==1){
                setSlider(finalres.data)
                setCount(finalres.limit)
                setpath(finalres.path)

            }
        })
    }
    /* pagination programming... */
    const [currentPage, setCurrentPage] = useState(1);
    let [count,setCount] = useState([])
    const totalPages = count;
    
    useEffect(()=>{
        let SearchData = {...searchSlider}
        SearchData['CurrentPage']=currentPage
        showSlider(SearchData);
        Sliderdata()
    },[currentPage])
    /* pagination programming closed */

    let DeleteFunc =(delId)=>{
       if(window.confirm('Are you sure wants to delete')){
        axios.delete(`http://localhost:8080/admin/slider/delete/${delId}`)
        .then((response)=>{
            console.log(response.data)
            Sliderdata()
        })
    }
    }
    let allDeleteCollection =(event)=>{
       let currentId = event.target.value;
       if(!allIds.includes(currentId)){
        setAllids([...allIds,currentId])
       }
       else{
        let finalId = allIds.filter((v)=>v!=currentId)
         setAllids(finalId)
       }

    }
     let allCollection=()=>{
       
         if(allIds.length>=1){
            axios.post(`http://localhost:8080/admin/slider/deletemany`,{ids:allIds})
            .then((ress)=>{
                console.log(ress.data)
                Sliderdata()
            })
            .catch((error)=>{
                console.log(error)
            })
         }
        else{
            alert('please select checkBox which you want to delete it..')
        }
     }
     /* search programming*/
     let [searchSlider,showSlider]=useState(null)
      let SliderSearch =(event)=>{
        event.preventDefault()
        let obj ={
            Slidername:event.target.Slidername.value,
            Sliderdec:event.target.Sliderdec.value
        }
        showSlider(obj)
      }
     /* closed */
    useEffect(()=>{
        Sliderdata()
    },[searchSlider])
    return (
        <div>
            <div className='mx-8'>
                <h5 className='text-red-500'>Home / View Slider</h5>
            </div>
            <form action="" onSubmit={SliderSearch}  className='bg-purple-500 p-4'>
       <div className='flex justify-center gap-4 '>
       <div>
       <input name='Slidername' type="text" className='border p-2'  placeholder='Slider Name'/>
       </div>
       <div>
       <input name='Sliderdec' type="text" className='border p-2'  placeholder='Slider Dec'/>
       </div>
       <div>
        <button className='bg-blue-700 p-2 w-[200px] text-center text-white'>Search</button>
       </div>
       </div>
           </form>
            <ul class="container mx-auto divide-y divide-gray-400 divide-dotted">
                <li class="w-full flex items-center px-2 py-2 ">

                </li>
                <li class="w-full flex items-center px-4 py-2">
                    <div class="w-full">

                        <form action="">

                            <table class="table-fixed text-sm w-full">
                                <thead className='d-flex gap-3 w-full'>
                                    <tr class="bg-purple-800 text-white w-[100%] h-[50px] rounded">
                                        <th><button className='mx-3' type='button' onClick={allCollection}>Delete</button></th>
                                        <th class="px-1">SI.No.</th>
                                        <th class="px-1">Slider Name</th>
                                    
                                        <th class="px-1">Heading</th>
                                        <th class="px-1">Sub Heading</th>
                                        <th class="px-1 mx-4">Image</th>
                                        <th class="px-1">Action</th>

                                        <th class="px-1">Status</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-dotted divide-purple-500">
                                      {getSlider.length>=1 ? 
                                      getSlider.map((items,index)=>{
                                        return(
                                            <tr>
                                            <th><input onClick={allDeleteCollection} value={items._id} type="checkbox" className='border mx-3' /></th>
                                            <th class="px-1 text-xs p-2 text-white w-[50px] ">
                                                <p className='bg-black w-[20px] text-center mx-5 rounded'>{(((currentPage-1)*2)+(index+1))}</p>
                                            </th>
                                            <td class="px-1 text-xs py-2">{items.SliderName}</td>
                                            <td class="px-1 text-xs py-2">{items.SliderHead1}</td>
                                            <td class="px-1 text-xs p-3">{items.SliderHead2}</td>
                                            <td class="px-1 text-xs p-3"><img src={path+items.SliderImage} alt=""  className='w-[50px]'/></td>
                                            <div className='flex gap-2 mt-3 cursor-pointer'>
                                                <td><button type='button' onClick={()=>DeleteFunc(items._id)}  className='bg-red-600 rounded text-center text-[14px] text-white p-2' title='delete'>Delete</button></td>
                                               <Link href={`/slider-detail/${items._id}`}>
                                               <td><button className='bg-yellow-600 p-2 rounded text-white text-center' title='edit'><FaRegEdit className='text-[18px] text-white text-center' /></button></td>
                                               </Link>
                                            </div>
                                            <td><button className=' bg-blue-700 text-white rounded   p-2 roundeds'>{items.SliderStatus==1 ? 'Active':'DeActive'}</button></td>
    
    
                                           </tr>
                                        )
                                      })
                                      :
                                     <div className='fixed top-[50%] left-[50%]'>
                                        
                                     <img src="https://cdn.dribbble.com/users/2014028/screenshots/4337298/flower_puzzles_preloader_for_dribble.gif" width={200} alt="" />
                                     </div>
                                      }
                                 
                                        
                                   
                                  
                                    











                                </tbody>
                            </table>
                            <ResponsivePagination
                           current={currentPage}
                             total={totalPages}
                           onPageChange={setCurrentPage}
                             />
                        </form>
                    </div>
                    
                </li>
            </ul>
        </div>
    )
}
