'use client'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import Link from 'next/link';

export default function page() {
    let [viewData,updatedData]=useState([])
    let [getpath,setpath] = useState('')
    let viewProduct =()=>{
        axios.get(`http://localhost:8080/admin/product/view`)
        .then((response)=>{
            return response.data
           
        })
        .then((finalres)=>{
            if(finalres.status==1){
                updatedData(finalres.data)
                setpath(finalres.path)
            }
        })
    }
    let deleteProduct=(delId)=>{
       axios.delete(`http://localhost:8080/admin/product/delete/${delId}`)
       .then((ress)=>{
          console.log(ress.data)
          viewProduct()
       })
    }
    useEffect(()=>{
        viewProduct()
    },[])

  return (
    <div>
            <div className='mx-8'>
                <h5 className='text-red-500'>Home / View Product</h5>
            </div>
            <ul className="container mx-auto divide-y divide-gray-400 divide-dotted">
                <li className="w-full flex items-center px-2 py-2">

                </li>
                <li className="w-full flex items-center px-4 py-2">
                    <div className="w-full">

                        <form action="">

                            <table className="table-fixed text-sm w-full">
                                <thead className='d-flex gap-3'>
                                    <tr className="bg-purple-800 text-white text-[12px] w-[100%]">
                                        <th><button type='button'>Delete</button></th>
                                        <th className="px-1"><p>SI.No.</p></th>
                                        <th className="px-1"><p>Product Name</p></th>
                                        <th className="px-1 mx-4"><p>Description</p></th>
                                        <th className="px-1"><p>Short Description</p></th>
                                        <th className="px-1"><p>Thumbnail</p></th>
                                        <th className="px-1"><p>Action</p></th>

                                        <th className="px-1"><p>Status</p></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-dotted divide-purple-500">
                                    {viewData.map((items,index)=>{
                                        return(
                                            <tr>
                                            <th><input type="checkbox"  className='border'/></th>
                                            <th className="px-1 text-xs py-2 text-purple-700">{index+1}</th>
                                            <td className="px-1 text-xs py-2">{items.ProductName}</td>
                                            
                                            <td className="px-1 text-xs p-3">{items.ProductDec1}</td>
                                            <td className="px-1 text-xs p-3">{items.ProductDec2}</td>
                                            <td className="px-1 text-xs p-3 " ><img src={getpath+items.ProductImage} alt=""width={100} className=''/></td>
                                            <div className='flex gap-2 mt-3 cursor-pointer'>
                                                <td><button type='button' onClick={()=>deleteProduct(items._id)} className='' title='delete'><MdDelete className='text-[18px] text-red-600' /></button></td>
                                               <Link href={`/add-product/${items._id}`}>
                                               <td><button className='' title='edit'><FaRegEdit className='text-[18px] text-yellow-300' /></button></td>
                                               </Link>
                                            </div>
                                            <td><button className='  p-2 roundeds'>{items.ProductStatus}</button></td>


                                           </tr>
                                        )
                                    })}
                                    
                                       
                                           
                                      
                                    
                                       
                                           
                                  
                                   






                                </tbody>
                            </table>
                        </form>
                    </div>
                    {/* <div class="ml-5 text-right w-1/3">
 <div class="text-xs font-semibold inline-block font-mono whitespace-nowrap px-2 py-1 rounded text-white bg-pink-500 rounded-2">table-fixed</div> 
</div> */}
                </li>
            </ul>
        </div>
  )
}
