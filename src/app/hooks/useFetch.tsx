import axios from "axios"
import { useCallback, useEffect, useState } from "react";

function useFetch<T>(url:string) {

  const [products,setProducts]=useState<T[]>([]);  

  const fetchUser=useCallback(async()=>{
    const response=await axios.get(url);
    if(response.data){
      console.log(response.data);
      setProducts(response.data);
    }
  },[url]);
  
  useEffect(()=>{
    fetchUser();
  },[fetchUser]);

  return [products];

}

export default useFetch;