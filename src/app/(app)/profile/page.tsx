"use client";

import { useAppSelector } from "@/app/store/hooks/hooks";
import React from "react";

type tokenType={
 name:string;
}
type storeUser={
  token:tokenType | null
}
export default function Page() {

  const storeUser:storeUser = useAppSelector((state)=>state.token);
  console.log("storeUser", storeUser);

  return <div>{storeUser ? `Hello ${storeUser?.token?.name}` : "Not logged in"}</div>;
}
