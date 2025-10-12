"use client";

import useDebounce from "@/app/hooks/useDebounce";
import useFetch from "@/app/hooks/useFetch";
import React, { useState, useMemo, useEffect } from "react";

type Product={
  title:string;
  description:string;
}

export default function PerformanceDemo() {
  const [search, setSearch] = useState("");
  const [debouncedsearch, handleSearch]=useDebounce(search,1000);

  useEffect(() => {
    handleSearch();
  }, [search]);


  const [products]=useFetch<Product>("https://fakestoreapi.com/products");
  

  const filteredData = useMemo(() => {
    
      return products.filter((item) =>{

        const title=item.title.toLowerCase().includes(debouncedsearch.toLowerCase());
        const description= item.description.toLowerCase().includes(debouncedsearch.toLowerCase());
        
        return title || description;
      }
      );
    
  }, [products,debouncedsearch]);
 

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">
        React useMemo Performance Visualizer
      </h2>
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          placeholder="Search item..."
          onChange={(e)=>setSearch(e.target.value)}
        />
       
      </div>
      <div>Showing {filteredData.length} results</div>
      {filteredData?.map((data,index)=>(
        <div key={index} className="flex gap-1">
        <p>{data.title}</p>
        <p>{data.description}</p>
       
        </div>
      ))}
    </div>
  );
}
