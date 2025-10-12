"use client";

import { useCallback, useRef, useState } from "react";

function useDebounce(search:string, time:number) {

   const [debounceSearch, setDebounceSearch]=useState("");
   const searchRef = useRef<NodeJS.Timeout | null>(null);
  
   const handleSearch = useCallback(() => {
    const searchValue = search;

    if (searchRef.current) {
      clearTimeout(searchRef.current);
    }

    searchRef.current = setTimeout(() => {
      setDebounceSearch(searchValue);
      console.log(searchValue);
    }, time);

  }, [time,search]);

  return [debounceSearch, handleSearch] as const;
}

export default useDebounce;
