'use client'
import Cookies from 'js-cookie'
import React, { createContext, useEffect, useState } from 'react'
import { IoNuclear } from 'react-icons/io5'
export const ContextBlinkit = createContext()
export default function ContextApi({children}) {
   const Contact = Cookies.get('phone')
   const [getContact,setContact] = useState(Contact ?? '')
    const token = Cookies.get('token')
    const user = Cookies.get('username')
    const [getProfile,setProfile] = useState(user ?? '')
    let [getToken,setToken] = useState(token ?? '')
    const [Cart,setCart] = useState(JSON.parse(localStorage.getItem('cart')) ?? [])
    const obj = {Cart,setCart,getToken,setToken,getProfile,setProfile,getContact,setContact}
    useEffect(()=>{
      if(getToken!=='' || getToken!==undefined){
         Cookies.set('token',getToken)
      }
    },[getToken])
    useEffect(()=>{
       if(getProfile!=='' || getProfile!==undefined || getProfile!==null){
        Cookies.set('username',getProfile)
       }
    },[getProfile])
    useEffect(()=>{
         if(Cart!==undefined || Cart!==''){
            localStorage.setItem('cart',JSON.stringify(Cart))
         }
    },[Cart])

    useEffect(()=>{
       if(getContact!=='' || getContact!==undefined || getContact!==null){
         Cookies.set('phone',getContact)
       }
    },[getContact])
  return (
    <ContextBlinkit.Provider value={obj}>
       {children}
    </ContextBlinkit.Provider>
  )
}
