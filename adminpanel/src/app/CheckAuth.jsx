import { redirect } from 'next/navigation'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'

export default function CheckAuth() {
    let token = useSelector((store)=>{
        return store.loginReducer.token
       
    })
    useEffect(()=>{
        if(token===undefined||token===''){
            redirect('/')
        }
    })
  return (
    <div>

    </div>
  )
}
