"use client"
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import axios from 'axios';
import Link from 'next/link';
/* pagination  */

import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';
import { useSelector } from 'react-redux';

/* pagiation closed */


export default function page() {
  
  let token = useSelector((store)=>{
     return store.loginReducer.token
  })

  
  let [allIds,setAllIds] = useState([])
  let [category,setCategory]=useState([])
  let [path,setpath] = useState('')


  
 
  let viewData = ()=>{
    
    axios.get('http://localhost:8080/admin/category/view',{params:searchObj,
       headers:{
        Authorization:'Brearer '+token
       }
    })
    .then((res)=>{
     return res.data
     
     
    })
    .then((finalresonse)=>{
    console.log(finalresonse) 
      if(finalresonse.status==1){
        setCategory(finalresonse.Data)
        setTot(finalresonse.totalPage)
        setpath(finalresonse.path)
       
        

      }
     
    })
  }

  let deleteRow =(delId)=>{
   if( window.confirm('delete???')){
    axios.delete(`http://localhost:8080/admin/category/delete/${delId}`)
    .then((ress)=>{
      console.log(ress.data) 
      viewData()
    })
  }
  
  }
  let allIdsCollection = (event)=>{
    let currentId = event.target.value;
    if(!allIds.includes(currentId)){
      setAllIds([...allIds,currentId])
    }
    else{
      let finalId = allIds.filter((v)=>v!=currentId)
      setAllIds(finalId)
    }
    
  }
  let allCheckDel =()=>{
    if(allIds.length>=1){
      axios.post(`http://localhost:8080/admin/category/muldelete`,{ids:allIds})
      .then((ress)=>{
        console.log(ress.data)
        viewData()
      })

    }
    else{
      alert('please check atleast one box')
    }
  }
  /* search data */
  let [searchObj,setObj]=useState(null)
  let SearchData= (event)=>{
    event.preventDefault()
    let obj={
       catName:event.target.catName.value,
       catDec:event.target.catDec.value
    }
    setObj(obj)
  }
  
  /* Pagination program start */
  let [currentPage,setCurrentPage]=useState(1)
  let [TotPage,setTot] = useState([])
  let totalPage =TotPage
  useEffect(()=>{
     let SearchData = {...searchObj}
     SearchData['currentPageNumber']=currentPage
     setObj(SearchData)
     viewData()
  },[currentPage])
  /* Pagination program closed */
  useEffect(()=>{
     viewData()
     /* console.log(searchObj) */
  },[searchObj])
  /* search closed */
  useEffect(()=>{
    console.log(allIds)
  },[allIds])
 useEffect(()=>{
    viewData()
  },[]); 
 
 
 
  
  return (
    <div>
    
         <div className='mx-8 flex gap-4 mb-4'>
       <h5 className='text-red-500 pt-2'>Home / View Parent Category</h5>
       <Link href={'/add-parent-category'}>
         <button className='bg-green-800 w-[300px] text-center rounded p-2 text-white'>Add Parent Category</button>
         </Link>
        </div>
    <form onSubmit={SearchData} action=""  className='bg-purple-500 p-4 '>
       <div className='flex justify-center gap-4 '>
       <div>
       <input name='catName' type="text" className='border p-2 w-[300px] rounded'  placeholder='Catgory Name'/>
       </div>
       <div>
       <input name='catDec' type="text" className='border p-2 w-[300px] rounded'  placeholder='Category Dec'/>
       </div>
       <div>
        <button type='submit' className='bg-blue-700 p-2 w-[200px] rounded text-center text-white'>Search</button> 
       </div>
       </div>
    </form>
    <ul class="container mx-auto divide-y divide-gray-400 divide-dotted">
  <li class="w-full flex items-center px-2 py-2">
   
  </li>
  <li class="w-full flex items-center px-4 py-2">
    <div class="w-full">

      <form action="">

      <table class="table-fixed text-sm w-full">
        <thead className='d-flex  bg-purple-700 h-[50px] rounded w-[100%]'>
          <tr className=" text-white w-[100%] border">
            <th><button type='button' onClick={allCheckDel} className='bg-red-600 p-2 mx-2 rounded'>All Delete</button></th>
            <th className="px-1">SI.N</th>
            <th className="px-1">Category Name</th>
            <th className="px-1 mx-4">Thumbnail</th>
            <th className="px-1">Description</th>
            <th className="px-3">Action</th>
           
            <th className="px-1">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dotted divide-purple-500 ">
          {category.length>=1 ? 
            category.map((items,index)=>{
              return(
                <tr>
                <td><input onClick={allIdsCollection} value={items._id} type="checkbox"  className='cursor-pointer'/></td>
              <th class="px-1 text-xs py-2 text-purple-700">{(((currentPage-1)*2)+(index+1))}</th>
              <td class="px-1 text-xs py-2">{items.CategoryName}</td>
              <td class="px-1 text-xs py-2"><img src={path+items.CategoryImage} alt=""  className='w-[50px]'/></td>
              <td class="px-1 text-xs p-3">{items.CategoryDec}</td>
              <div className='flex gap-2 mt-3 cursor-pointer'>
              <td className='text-[18px] text-white  p-2 bg-red-700 rounded'><button onClick={()=>deleteRow(items._id)} title='delete' type='button' className='text-[14px] text-center mx-1'>Delete{/* <MdDelete /> */}</button></td>
             <Link href={`/add-parent-category/${items._id}`}>
             <td><button className='bg-yellow-600 rounded p-2 text white' title='edit'><FaRegEdit className='text-[18px] text-white '/></button></td> 
             </Link>
              </div>
              <td><button className='bg-blue-600 rounded text-white text-center  p-2 roundeds'>{items.CategoryStatus==1 ? 'Active' : 'DeActive'}</button></td>
              
              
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
      </form>
      <ResponsivePagination
      current={currentPage}
      total={totalPage}
      onPageChange={setCurrentPage}
    />
    </div>
    {/* <div class="ml-5 text-right w-1/3">
      <div class="text-xs font-semibold inline-block font-mono whitespace-nowrap px-2 py-1 rounded text-white bg-pink-500 rounded-2">table-fixed</div> 
    </div> */}
  </li>
    </ul>
    </div>
  )
}
