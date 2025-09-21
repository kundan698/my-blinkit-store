'use client'
import axios from 'axios'
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';

export default function page() {
    let [getorder,setorder] = useState([])
    let [path,setpath] = useState('')
    let orderView = ()=>{
        axios.get(`http://localhost:8080/admin/order-practice/view`,{params:getsearch})
        .then((ress)=>{
            return ress.data
        })
        .then((finalRess)=>{
            if(finalRess.status==1){
                 setorder(finalRess.data)
                 setCount(finalRess.limit)
                 setpath(finalRess.path)
            }
        })
    }
    /* Searching Programming  start */
    let [getsearch,setsearch]=useState(null)
    let Search = (event)=>{
        event.preventDefault()
        let obj ={
            orderName:event.target.orderName.value,
            orderDec:event.target.orderDec.value
        }
        setsearch(obj)
    }
  /* Searching Programming Closed */

  /* Pagination Programming start */
  const [currentPage, setCurrentPage] = useState(1);
  let [Count,setCount] = useState([])
  const totalPages = Count;
  useEffect(()=>{
     let SearchData = {...getsearch}
     SearchData['CurrentPage'] = currentPage
     setsearch(SearchData)
     orderView()
  },[currentPage])
  /* Pagination Programming Closed */

  /* delete data programming */
    let delItem = (delId)=>{
        if(window.confirm('Are You Sure Wants to delete..')){
        axios.delete(`http://localhost:8080/admin/order-practice/delete/${delId}`)
        .then((ress)=>{
            console.log(ress.data)
            orderView()
        })
    }
    }
  /* delete data programming closed */
  
    useEffect(()=>{
        orderView()
    },[getsearch])
    
    
  return (
    <div>
         <div className='bg-slate-300 flex p-4 gap-6'>
             <p className='pt-3 font-bold text-purple-900'>Home/Order</p>
            <div >
            <Link href={'/add-order'}>
            <button className='bg-black text-white rounded p-2 text-center '>Add Order</button>
            </Link>
            </div>
         </div>

         <div class="relative overflow-x-auto shadow-md sm:rounded-lg mt-10">
          <form action="" onSubmit={Search}  className='bg-purple-500 p-4'>
                <div className='flex justify-center gap-4 '>
                    <div>
                        <input name='orderName' type="text" className='border p-2 w-[300px] rounded' placeholder='subCat Name' />
                    </div>
                    <div>
                        <input name='orderDec' type="text" className='border p-2 w-[300px] rounded' placeholder='subCat Dec' />
                    </div>
                    <div>
                        <button type='submit' className='bg-blue-700 rounded p-2 w-[200px] text-center text-white'>Search</button>
                    </div>
                </div>
            </form>
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs  uppercase bg-pink-600 text-white dark:bg-gray-700 dark:text-gray-400">
            <tr className='text-[12px] '>
            <th scope="col" className="px-2 py-3">
                    SI.No.
                </th>
                <th scope="col" className="px-2 py-3">
                    Product
                </th>
                <th scope="col" className="px-6 py-3">
                    Color
                </th>
                <th scope="col" className="px-6 py-3">
                    Category
                </th>
               
                <th scope="col" className="px-6 py-3">
                   Description
                </th>
                <th scope="col" className="px-6 py-3">
                    Image
                </th>
                <th scope="col" className="px-6 py-3">
                    Price
                </th>

                <th scope="col" className="px-6 py-3">
                    MRP
                </th>
                <th scope="col" className="px-6 py-3 mx-5">
                    Action
                </th>
                <th scope="col" className="px-6 py-3">
                    Status
                </th>
            </tr>
        </thead>
        <tbody>
            {getorder.length>=1 ?
              getorder.map((items,index)=>{
                return(
                    <tr id='txt' className="odd:bg-white bg-slate-300 odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 ">
                    <td scope="row" className="px-2 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                  {(((currentPage-1)*2)+(index+1))}
                </td>
                <td scope="row" className="px-2 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {items.OrderName}
                </td>
                <td class="px-2 py-4 ">
                    <select name="" id="" className='border w-[100px]'>
                        {items.OrderColorMulti.map((color)=>{
                            return(
                                <option value="">{color.ColorName}</option>
                            )
                        })}
                      
                     
                    </select>
                   
                </td>
                <td class="px-2 py-4">
                   {items.ParentCategory.CategoryName}
                </td>
                
                <td>
                   <p className='mx-5'>{items.OrderDescription}</p>
                </td>
                <td className='mx-4'>
                   <img src={path+items.OrderImage} alt=""  className='w-[50px] mx-4'/>
                </td>
                  <td class="px-2 py-4">
                   {items.OrderPrice}
                </td>
                <td>
                    <p>{items.OrderMrp}</p>
                </td>
                <td class="px-2 py-4 flex">
                <button onClick={()=>{delItem(items._id)}} type='button' class="font-medium   bg-red-700 text-white p-2 rounded text-center">Delete</button>
                    
                   <Link href={`/add-order/${items._id}`}>
                   <button type='button' class="font-medium mx-4  bg-yellow-500 text-white p-2 rounded text-center">Edit</button>
                   </Link>
                   
                </td>

                <td>
                    <button className='bg-blue-700 p-2 mx-5 text-white text-center rounded'>{items.OrderStatus==1 ? 'Active' : 'DeActive'}</button>
                </td>

               </tr>
                )
              })
            :
            'please wait..'
            }
           
                   
              
            
            
        </tbody>
    </table>
    <ResponsivePagination
      current={currentPage}
      total={totalPages}
      onPageChange={setCurrentPage}
    />
    
</div>

    </div>
  )
}
