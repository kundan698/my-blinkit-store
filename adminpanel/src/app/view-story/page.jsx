'use client'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import axios from 'axios';
import Link from 'next/link';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';

export default function page() {
  let [viewStory, setStory] = useState([])
  /* let[banner,setBanner] = useState('') */
  let [paths, setpaths] = useState('')
  let StoryFunction = () => {
    axios.get(`http://localhost:8080/admin/story/view`,{params:search})
      .then((ress) => {
        return ress.data

      })

      .then((finalRess) => {
        if (finalRess.status == 1) {
          setStory(finalRess.data)
          setCount(finalRess.limit)
          setpaths(finalRess.path)
         /*  setBanner(finalRess.path) */

        }
      })
  }
  /* searching programing start.. */
  let [search,setSearch]=useState(null)
  let Searching =(event)=>{
    event.preventDefault()
    
    let object={
      storyname:event.target.storyname.value,
      storydec:event.target.storydec.value
    }
    setSearch(object)
    console.log(object)

  }
  /* Searching Programming Closed... */

  /* Delete programming Start.... */
  let DeleteData=(DeleteId)=>{
    if(window.confirm('Are you sure wants to delete it..??')){
    axios.delete(`http://localhost:8080/admin/story/delete/${DeleteId}`)
    .then((Result)=>{
      console.log(Result.data)
      StoryFunction()
    })
    .catch((error)=>{
      console.log(error)
    })
  }
  }

  /* Delete Programming Closed */

   /* pagination programming start */
   const [currentPage, setCurrentPage] = useState(1);
   let [count,setCount] = useState([])
   const totalPages =count;
   useEffect(()=>{
      let searchStory= {...search}
      searchStory['CurrentPage'] = currentPage
      setSearch(searchStory)
      StoryFunction()
   },[currentPage])
   /* pagination programmin closed */

  useEffect(() => {
    StoryFunction()
  },[search])/* search dependancy of searching box on find data  */
  return (
    <div>
      <div className='flex justify-center p-2   w-[100%]'>
        <h1 className='mx-10 pt-2 font-bold text-purple-700 cursor-pointer'>Home / View Story</h1>
        <Link href={'/add-story'}>
          <button className='bg-purple-600 text-white p-2 '>Add Story</button>
        </Link>
      </div>
      <ul className="container mx-auto divide-y divide-gray-400 divide-dotted">
        <li className="w-full flex items-center px-2 py-2">

        </li>
        <li className="w-full flex items-center px-4 py-2">
          <div className="w-full">
            <form action="" onSubmit={Searching} className='bg-purple-500 p-4'>
              <div className='flex justify-center gap-4 '>
                <div>
                  <input name='storyname' type="text" className='border p-2 bg-transparent' placeholder='Story Name' />
                </div>
                <div>
                  <input name='storydec' type="text" className='border p-2 bg-transparent' placeholder='Slider Dec' />
                </div>
                <div>
                  <button type='submit' className='bg-blue-700 p-2 w-[200px] text-center text-white'>Search</button>
                </div>
              </div>
            </form>
            <table className="table-fixed text-sm w-full">
              <thead classNameName='d-flex gap-3'>
                <tr className="bg-purple-800 text-white p-3">
                  <th><button>Delete</button></th>

                  <th className="px-1">SI.N</th>
                  <th className="px-1">Story Name</th>
                  <th className="px-1 mx-4">Image</th>
                 {/*  <th className="px-1 mx-4">Banner</th>  pending mode..*/}
                  <th className="px-1">Description</th>
                  <th className="px-1">Action</th>

                  <th className="px-1">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dotted divide-purple-500">
                {viewStory.length>=1 ? 
                 viewStory.map((items,index)=>{
                  return(
                    <tr className='borbtm bg-zinc-700 text-white text-[18px]'>
                    <td className="px-1 text-xs py-2 text-purple-700"><input type="checkbox" className='w-[20px] h-[20px] p-2' /></td>
                    <td className="px-1 text-xs py-2 text-[18px]">{(((currentPage-1)*2)+(index+1))}</td>
                    <td className="px-1 text-xs py-2 text-[18px]">{items.StoryName}</td>
                    <td className="px-1 text-xs py-2"><img src={paths + items.StoryImage} alt="" className='w-[50px] rounded-lg' /></td>
                    {/* <td className="px-1 text-xs py-2"><img src={banner + items.StoryBanner} alt="" className='w-[50px] rounded-lg' /></td> */}
                    <td class="px-1 text-xs p-3 text-[18px]">{items.StoryDec}</td>
                    <div className='flex gap-2 mt-3 cursor-pointer'>
                      <td className=''><button type='button' onClick={()=>DeleteData(items._id)} className=''><MdDelete title='delete' className='text-red-600  text-[20px] ' /></button></td>
                      <Link href={`/add-story/${items._id}`}>
                      <td><button className=''><FaRegEdit title='edit' className='text-[18px] text-yellow-300' /></button></td>
                      </Link>
                    </div>
                    <td><button className='  p-2 roundeds'>{items.StoryStatus == 1 ? 'Active' : 'Deactive'}</button></td>


                  </tr>
                  )
                 })
                 :
                <div className='fixed top-[50%] left-[35%]'>
                  <img src="https://loading.io/assets/mod/spinner/spinner/lg.gif" alt="" />
                </div>
                }
                





              </tbody>
            </table>
            <ResponsivePagination
      current={currentPage}
      total={totalPages}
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

