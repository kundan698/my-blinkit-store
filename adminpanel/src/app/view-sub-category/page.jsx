'use client'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import axios from 'axios';
import Link from 'next/link';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';


export default function page() {
    let [getview,setview]=useState([])
    let [path,setpath] = useState('')
     let viewData = ()=>{
          axios.get(`http://localhost:8080/admin/practice-subcat/view-sub`,{params:dataFind})
          .then((ress)=>{
            return ress.data
          })
          .then((finalRess)=>{
            if(finalRess.status==1){
              setview(finalRess.data)
              setCount(finalRess.limit)
              setpath(finalRess.path)
            }
          })
     }
     /* delete programming start */
      let delData = (delId)=>{
        if(window.confirm('Are you Sure Wants to delete')){
        axios.delete(`http://localhost:8080/admin/practice-subcat/delete/${delId}`)
        .then((ress)=>{
            console.log(ress)
            viewData()
        })
    }

      }

     /* Delete Programming closed */
     /* Searching Programming Start */
     let [dataFind,setFind] = useState(null)
      let SearchData =(event)=>{
        event.preventDefault()
        let obj ={
            subName:event.target.subName.value,
            subDec:event.target.subDec.value

        }
        setFind(obj)
        console.log(obj)
      }
     /* Searching Programming Closed. */
     /* Pagination Programming Start */
     const [currentPage, setCurrentPage] = useState(1);
     const [count,setCount] = useState([])
     const totalPages = count;
     useEffect(()=>{
         let SearchData = {...dataFind}
         SearchData['CurrentPage'] = currentPage
         setFind(SearchData)
         viewData()
     },[currentPage])
     /* Pagination Programming Closed */
     useEffect(()=>{
        viewData()
     },[dataFind])

    return (
        <div className=''>
            <div className='mx-8'>
                <h5 className='text-red-500'>Home / View Sub Category</h5>
            </div>
            <form action="" onSubmit={SearchData} className='bg-purple-500 p-4'>
                <div className='flex justify-center gap-4 '>
                    <div>
                        <input name='subName' type="text" className='border p-2 w-[300px] rounded' placeholder='subCat Name' />
                    </div>
                    <div>
                        <input name='subDec' type="text" className='border p-2 w-[300px] rounded' placeholder='subCat Dec' />
                    </div>
                    <div>
                        <button type='submit' className='bg-blue-700 rounded p-2 w-[200px] text-center text-white'>Search</button>
                    </div>
                </div>
            </form>
            <ul className="container mx-auto divide-y divide-gray-400 divide-dotted">
                <li className="w-full flex items-center px-2 py-2">

                </li>
                <li className="w-full flex items-center px-4 py-2">
                    <div className="w-full">

                        <form action="">

                            <table className="table-fixed  w-full">
                                <thead classNameName='d-flex gap-3 w-full'>
                                    <tr className="bg-purple-800 text-[12px] uppercase h-[40px] text-white w-[100%]">
                                        <th><button>Delete</button></th>
                                        <th className="px-1 text-[14px]"><p className='text-[12px]'>SI.No.</p></th>
                                        <th className="px-1"><p className='text-[12px]'>SubCategory</p></th>
                                        <th className="px-1"><p> Parent Category </p></th>
                                        <th className="px-1 mx-4"><p>Thumbnail</p></th>
                                        <th className="px-1"><p>Description</p></th>
                                        <th className="px-1"><p>Action</p></th>

                                        <th className="px-1"><p>Status</p></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-dotted divide-purple-500">
                                   {getview.length>=1 ?
                                    getview.map((items,index)=>{
                                        return (
                                            <tr>
                                        <th><input type="checkbox" classNameName='border' /></th>
                                        <th className="px-1 text-xs py-2 text-purple-700">{(((currentPage-1)*2)+(index+1))}</th>
                                        <td className="px-1 text-xs py-2">{items.SubCategoryName}</td>
                                        {/*  <td className="px-1 text-xs py-2">{items.subCatName}</td> */}
                                        <td className="px-1 text-xs py-2">{items.ParentCategory.CategoryName}</td>
                                        <td className="px-1 text-xs py-2 "><img src={path+items.SubImage} alt="" className='w-[50px]' /></td>
                                        <td className="px-1 text-xs p-3">{items.SubDec}</td>
                                        <div className='flex gap-2 mt-3 cursor-pointer'>
                                            <td className=''><button onClick={()=>delData(items._id)} type='button' className='bg-red-700 text-white p-2 rounded text-center' title='delete'>Delete</button></td>

                                            <Link href={`/add-sub-category/${items._id}`}>
                                            <td><button className='bg-yellow-600 p-2 rounded ' title='edit'><FaRegEdit className='text-[18px] text-white' /></button></td>
                                            </Link>

                                        </div>
                                        <td><button className='bg-blue-600 p-2 rounded text-white'>{items.SubStatus==1 ? 'Active' : 'DeActive'}</button></td>


                                    </tr>
                                        )
                                    })
                                   :
                                   <div className='fixed top-[50%] left-[50%]'>
                                    <img src="https://hackernoon.com/images/0*4Gzjgh9Y7Gu8KEtZ.gif" alt=""  className='w-[200px]'/>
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
