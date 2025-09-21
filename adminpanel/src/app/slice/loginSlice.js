import { createSlice } from "@reduxjs/toolkit";
import { deleteCookie, getCookie, setCookie } from "cookies-next";

const initialState ={
    token:getCookie('token') ?? '',
}
export const LoginSlice = createSlice({
    name:'login',
    initialState,
    reducers:{
        tokenCreate:(oldState,adminLogin)=>{
            let {payload} = adminLogin
           
            oldState.token = payload.token
            setCookie('token',payload.token)
           

        },
        LogOut:(oldState)=>{
            oldState.token=''
            deleteCookie('token')
        }
    }
})
export const {tokenCreate,LogOut} =LoginSlice.actions
export default LoginSlice.reducer