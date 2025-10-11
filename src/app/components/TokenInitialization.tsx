"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux"
import { storeToken } from "../store/slices/TokenSlice";

type User = { sub?: string; name?: string; admin?: boolean; iat?: number } | null;

export default function TokenIntialization({token,children}:{token: User , children:React.ReactNode}){

    const dispatch=useDispatch();
    useEffect(()=>{
        dispatch(storeToken(token))
    },[dispatch,token]);

    return <>{children}</>

}