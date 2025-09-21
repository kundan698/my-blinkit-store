'use client'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function page() {
    let [getUser,setUser] = useState([])
    let [path,setpath] = useState('')
    let viewUser =()=>{
        axios.get(`http://localhost:8080/website/register/view`)
        .then((ress)=>{
            return ress.data
        })
        .then((finalResult)=>{
            if(finalResult.status==1){
             setUser(finalResult.data)
             setpath(finalResult.path)

            }
        })
    }
    useEffect(()=>{
        viewUser()
    },[])
  return (
    

<div class="relative overflow-x-auto shadow-md sm:rounded-lg mt-[40px]">
<form  action=""  className='bg-purple-500 p-4 '>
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
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-white uppercase w-[100%] bg-purple-600  dark:bg-gray-700 dark:text-gray-400">
            <tr className='w-[100%]'>
            <th scope="col" class="px-6 py-3">
                  SI No.
                </th>
                <th scope="col" class="px-6 py-3">
                   User Name
                </th>
                <th scope="col" class="px-[70px] py-3">
                    Email
                </th>
                <th scope="col" class="px-6 py-3">
                   Password
                </th>
                <th scope="col" class="px-6 py-3">
                   profile
                </th>
                <th scope="col" class="px-6 py-3">
                   
                </th>
                <th scope="col" class=" py-3 ">
                   <p className=''> Action</p>
                   </th>
            </tr>
        </thead>
        <tbody>
          {getUser.length>=1 ? 
           getUser.map((items,index)=>{
            return(
              <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
               <div className='mx-8'>
               <th className='mx-6 pt-[30px] space-x-3'>
                 {index+1}
                </th>
               </div>
              <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                 {items.UserName}
              </th>
              <td class="px-6 py-4">
                 {items.Email}
              </td>
              <td class="px-6 py-4">
                 {items.Password}
              </td>
              <td class="px-6 py-4">
                 <img src={path+items.Profile} alt=""  className='w-[50px] rounded-full h-[50px]'/>
              </td>
              
              <td class=" py-4">
                  <a href="" class="font-medium bg-red-600 text-white p-2 rounded dark:text-blue-500 hover:underline">Delete</a>
              </td>
              <td class=" py-4">
                  <a href="" class="font-medium  dark:text-blue-500 hover:underline bg-yellow-500 p-2 rounded text-white">Edit</a>
              </td>
              
          </tr>
            )
           })
          :
          'please wait..'
        }
           
            
        </tbody>
    </table>
</div>

  )
}
