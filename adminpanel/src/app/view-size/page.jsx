'use client'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import axios from 'axios';
import Link from 'next/link';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';

export default function page() {
  let [viewsize,updatesize]=useState([])
  let ViewSize =()=>{
    axios.get(`http://localhost:8080/admin/size/view`,{params:searchSize})
    .then((response)=>{
      return response.data
    })
    .then((finalRess)=>{
      if(finalRess.status==1){
        updatesize(finalRess.data)
        setPage(finalRess.limit)
       

      }
    })
  }
  let SizeDataDelete =(delid)=>{
    if(window.confirm('do you wants to delete?')){
     axios.delete(`http://localhost:8080/admin/size/delete/${delid}`)
     .then((ress)=>{
      console.log(ress)
      ViewSize()
     })
    }

  }
  /* size search */
  let [searchSize,showSize]=useState(null)
   let SearchSize = (event)=>{
    event.preventDefault()
    let obj ={
      Sizename:event.target.Sizename.value,
      Sizedec:event.target.Sizedec.value

    }
    showSize(obj)
   }
  /* closed */
  /* pagination programming start */
     let [currentPage,setCurrentPage] = useState(1)
     let [getPage,setPage]=useState([])
     let totalPages =getPage
     useEffect(()=>{
       let SearchData = {...searchSize}
            SearchData['CurrentPageNumber'] = currentPage
            showSize(SearchData)
            ViewSize()
     },[currentPage])
  /* Pagination Programing closed */
  useEffect(()=>{
     ViewSize()
  },[searchSize])
  return (
    <div>
         <div className='mx-8 flex gap-4 mb-3'>
       <h5 className='pt-2'>Home / View Size</h5>
       <Link href={'/add-size'}>
         <button className='bg-green-800 w-[100px] text-center rounded p-2 text-white'>Add Size</button>
         </Link>
    </div>
    <form action="" onSubmit={SearchSize}  className='bg-purple-500 p-4'>
       <div className='flex justify-center gap-4 '>
        <div>
        
        </div>
       <div>
       <input type="text" name='Sizename' className='border p-2 w-[300px] rounded'  placeholder='Search... Size Name'/>
       </div>
       <div>
       <input type="text" name='Sizedec' className='border  p-2 w-[300px] rounded'  placeholder='Search.. SizeDec'/>
       </div>
       <div>
        <button type='submit' className='bg-blue-700 p-2 w-[200px] rounded text-center text-white'>Search</button>
       </div>
       </div>
    </form>
    <ul className="container mx-auto divide-y divide-gray-400 divide-dotted">
 
  <li className="w-full flex items-center px-4 py-2">
    <div className="w-full">
     <form action="">
     <table className="table-fixed text-sm w-full">
        <thead className='p-3'>
          <tr className="bg-purple-800 text-white w-[100%] rounded-lg">
            <th className="px-1">Si No.</th>
          
            <th className="px-1 mx-4">Size Name</th>
            <th className="px-1">Action</th>
            <th className="px-1">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dotted divide-purple-500 ">
          {viewsize.length>=1 ? 
            viewsize.map((items,index)=>{
              return(
                <tr>
            <th className="px-1 text-xs py-2 text-purple-700">{(((currentPage-1)*2)+(index+1))}</th>
            <td className=""><p className='mx-5'>{items.AddSize}</p></td>
            <div className='flex gap-2 mt-3 cursor-pointer mb-4'>
               <td className='text-[18px] text-white  p-2 bg-red-700 rounded'><button type='button'  onClick={()=>{SizeDataDelete(items._id)}} className='text-[14px] text-center mx-1' title='delete'>Delete{/* <MdDelete   className='text-[18px] text-red-600'/> */}</button></td>
               <Link href={`/add-size/${items._id}`}>
               <td><button className='bg-yellow-600 rounded p-2 text white' title='edit'><FaRegEdit className='text-[18px] text-white'/></button></td> 
               </Link>
                 </div>
           
            <td><button className='bg-blue-600 rounded text-white text-center    p-2 roundeds mx-3'>{items.AddStatus==1 ? 'Active' : 'DeActive'}</button></td> 
            
            </tr>
              )
            })
           :
           <>
            <div className='fixed top-[60%] left-[50%]'>
              <img src="https://icons8.com/preloaders/preloaders/332/In%20turn%20appearing.gif" alt="" className='w-[80px]'/>
            </div>
           </>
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
    {/* <div className="ml-5 text-right w-1/3">
      <div className="text-xs font-semibold inline-block font-mono whitespace-nowrap px-2 py-1 rounded text-white bg-pink-500 rounded-2">table-fixed</div> 
    </div> */}
  </li>
</ul>
    </div>
  )
}
