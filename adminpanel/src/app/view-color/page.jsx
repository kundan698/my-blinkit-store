"use client"
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import Link from 'next/link';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';
import { useSelector } from 'react-redux';


export default function page() {
    let token = useSelector((store)=>{
        return store.loginReducer.token
    })
    
   let [getView,setView] = useState([])
    let viewColor = ()=>{
        
        axios.get(`http://localhost:8080/admin/color/view`,{
            params:searchColor,
            headers:{
               Authorization:'Bearer ' +token
            }
            
        })
        .then((response)=>{
           return response.data
        })
        .then((finalResult)=>{
            if(finalResult.status==1){
                setView(finalResult.data)
                setRecord(finalResult.limit)
               /*  console.log(finalResult.data) */
            }
        })
    }
    let ColorDelete=(delId)=>{
        if(window.confirm('Are you sure wants to delete...???')){
        axios.delete(`http://localhost:8080/admin/color/delete/${delId}`)
        .then((ress)=>{
            console.log(ress.data)
            viewColor() 
        })
    }
    }
    /* search */
     let [searchColor,showColor]=useState(null)
    let SearchColor=(event)=>{
        event.preventDefault()
        let obj ={
            Colorname:event.target.Colorname.value,
            Colordec:event.target.Colordec.value
        }
        showColor(obj)
       
       
    }
    /* closed */
    /* Pagination Programming Start */
    let [currentPage,setCurrentPage] = useState(1)
    let [getRecord,setRecord] = useState([])
    const totalPage = 5
    useEffect(()=>{
        let SearchData = {...searchColor}
        SearchData['CurrentPageNumber'] = currentPage
        showColor(SearchData)
        viewColor()
         
    },[currentPage])
    /* Pagination Programming Closed. */
    useEffect(()=>{
        viewColor()
        
    },[searchColor])
  return (
    <div>
       

<div class="relative overflow-x-auto shadow-md sm:rounded-lg mt-10">
   
    <div className='flex p-2'>
    <h4 className='mx-4 text-blue-600 font-bold text-[20px] cursor-pointer'>Home/ View Color</h4>
    <Link href={'/add-color'}>
        <button className='bg-green-800 rounded text-white text-center p-2 w-[200px]'>Add Color</button>
        </Link>
    </div>
    
    <form action="" onSubmit={SearchColor}  className='bg-purple-500 p-4'>
       <div className='flex justify-center gap-4 '>
        
       <div>
       <input type="text" name='Colorname' className='border p-2 w-[300px] rounded shadow-purple-400'  placeholder='Color Name'/>
       </div>
       <div>
       <input type="text" name='Colordec'className='border p-2 w-[300px] rounded shadow-purple-400'  placeholder='Color Dec'/>
       </div>
       <div>
        <button type='submit' className='bg-blue-700 p-2 w-[200px] rounded text-center text-white'>Search</button>
       </div>
       </div>
    </form>
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs  uppercase bg-black text-white ">
            <tr>
            <th scope="col" className="px-6 py-3">
                  <button className='bg-red-700 rounded  p-2 text-white text-center'>Delete All</button>
                </th>
                <th scope="col" className="px-6 py-3">
                   SI No.
                </th>
                <th scope="col" className=" py-3 px-5">
                    Color Name
                </th>
                <th scope="col" className=" py-3 px-5">
                    Color Code
                </th>
                
                <th scope="col" className=" py-3 px-5">
                    Action
                </th>
                <th scope="col" className=" py-3 px-6">
                   Status
                </th>
            </tr>
        </thead>
        <tbody className='text-[18px]'>
            {getView.length>=1 ? 
              getView.map((item,index)=>{
                return(
                    <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
                         <td><input type="checkbox"  className='h-[20px] w-[20px] mx-6'/></td>
                    <th scope="row" className="px-6 py-4  font-medium text-gray-900 whitespace-nowrap dark:text-white">
                       
                      <p className='bg-purple-800 text-white text-center rounded w-[20px]'>{(((currentPage-1)*2)+(index+1))}</p>
                    </th>

                    <td class="px-6 py-4">
                       {item.ColorName}
                    </td>
                    <td class="px-6 py-4">
                       {item.ColorCode}
                    </td>
                    <div className='flex gap-2 mt-3 cursor-pointer'>
                   <td className='bg-red-600 p-2 rounded text-center'><button onClick={()=>ColorDelete(item._id)} className='text-center text-white' title='delete'>Delete</button></td>
                   <Link href={`/add-color/${item._id}`}>
                   <td><button  className='bg-yellow-600 p-2 rounded' title='edit'><FaRegEdit className='text-[18px] text-white'/></button></td>
                    </Link>
                     </div>
                    <td class="px-6 py-4">
                        <button className='bg-blue-700 rounded text-white p-2 '>
                        <a href="#" class="font-medium text-white text-[14px] dark:text-blue-500 hover:underline">{item.ColorStatus==1 ? 'Active' : 'Deactive'}</a>
                        </button>
                    </td>
                    </tr>
                )
              })
             :
             <>
              <div className='fixed top-[60%] left-[50%] '>
                <img src="https://icons8.com/preloaders/preloaders/835/Growing%20ring.gif" alt="" />
              </div>
             </>
            }
           
           
           
           
           
           
        </tbody>
    </table>
    <ResponsivePagination
      current={currentPage}
      total={totalPage}
      onPageChange={setCurrentPage}
    />
</div>

    </div>
  )
}
