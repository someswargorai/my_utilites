"use client";

import Pagination from "@/app/components/Pagination";
import { useAppSelector } from "@/app/store/hooks/hooks";
import Image from "next/image";
import React, { useState } from "react";

type tokenType = {
  name: string;
};
type storeUser = {
  token: tokenType | null;
};

const data= Array.from({length:103},(_,index)=>({
  index:index,
  name: "someswar",
  age: index+1,
  email: `someswar+${index}@klizos.com`
}))

export default function Page() {
  const storeUser: storeUser = useAppSelector((state) => state.token);
  const [currentPage, setCurrentPage]=useState<number>(1);
  const total=data.length;
  const [limit, setLimit]=useState(10);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  

  const selectedIdsFunc = (id: number) => {
    if (!selectedIds.includes(id)) {
      setSelectedIds([...selectedIds, id]);
    } else {
      const filteredData = selectedIds.filter((item) => item !== id);
      setSelectedIds(filteredData);
    }
    console.log("selectedIds", selectedIds);
  };

  const handleSelectAll = () => {
    if (selectedIds.length === data.length) {
      setSelectedIds([]);
    } else {
      for (let i = 0; i < data.length; i++) {
        setSelectedIds((prev) => [...prev, i]);
      }
    }
  };

  console.log("currentpage", currentPage)
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fbff] to-[#e6f0ff] p-6">
      
       {/* filters */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-8 bg-white p-4 rounded-xl shadow-md">

       
        <div className="col-span-1">
          <input
            type="text"
            placeholder="Search by company name"
            className="border border-gray-300 p-2 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        <div className="col-span-1">
          <select className="p-2 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none">
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </select>
        </div>

        <div className="col-span-1">
          <select className="p-2 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none">
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </select>
        </div>

        <div className="col-span-1">
          <select className="p-2 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-400 focus:outline-none">
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {/* profile design */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-white rounded-2xl shadow-lg p-6 max-w-6xl mx-auto">
        {/* Left Section */}
        <div className="col-span-1 flex flex-col items-center sm:items-start gap-6 border-r border-gray-200 pr-4">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <Image
              src="/profile.png"
              alt="Profile Picture"
              width={120}
              height={120}
              className="rounded-full border-4 border-blue-200 shadow-md"
            />
            <h2 className="mt-3 text-xl font-semibold text-gray-800">
              {storeUser?.token?.name || "John Doe"}
            </h2>
            <p className="text-gray-500 text-sm">UI/UX Designer</p>
          </div>

          {/* Address Cards */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg w-full shadow-sm">
            <div className="flex justify-between mb-1">
              <span className="font-semibold text-gray-700">
                Spotify New York
              </span>
              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-md">
                Primary
              </span>
            </div>
            <p className="text-gray-600 text-sm">170 William Street</p>
            <p className="text-gray-600 text-sm">New York, NY235</p>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-cyan-100 p-4 rounded-lg w-full shadow-sm">
            <div className="flex justify-between mb-1">
              <span className="font-semibold text-gray-700">Spotify LA</span>
              <span className="text-xs bg-cyan-200 text-cyan-800 px-2 py-1 rounded-md">
                Secondary
              </span>
            </div>
            <p className="text-gray-600 text-sm">22 Sunset Boulevard</p>
            <p className="text-gray-600 text-sm">Los Angeles, CA900</p>
          </div>

          {/* Skills */}
          <div className="w-full">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Branding",
                "UI Design",
                "Figma",
                "Adobe XD",
                "Prototyping",
              ].map((skill, idx) => (
                <span
                  key={idx}
                  className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="col-span-1 sm:col-span-2 flex flex-col gap-6 pl-4">
          <div className="flex flex-wrap gap-2 items-center">
            <h1 className="text-2xl font-bold text-gray-800">Jeremy Rose</h1>
            <span className="text-gray-500 text-sm">New York, NY</span>
          </div>

          <div>
            <span className="text-gray-600 font-medium">Product Designer</span>
          </div>

          {/* Ratings */}
          <div>
            <p className="font-semibold text-gray-700">Ratings</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-bold text-yellow-500">8.6</span>
              <span className="text-yellow-400">⭐</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            {["Send Message", "Contacts", "Report user"].map((action, idx) => (
              <button
                key={idx}
                className="px-4 py-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-full shadow hover:from-blue-500 hover:to-cyan-500 transition transform hover:scale-105"
              >
                {action}
              </button>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-200 pb-2">
            <span className="text-blue-600 font-semibold border-b-2 border-blue-500">
              Timeline
            </span>
            <span className="text-gray-500 hover:text-blue-600 cursor-pointer transition">
              About
            </span>
          </div>

          {/* Contact Info */}
          <div className="bg-gray-50 p-5 rounded-xl shadow-inner">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">
              Contact Information
            </h3>
            <p className="text-gray-600">
              <strong>Phone:</strong> +1 252-355-235
            </p>
            <p className="text-gray-600">
              <strong>Email:</strong> jeremy.rose@email.com
            </p>
            <p className="text-gray-600">
              <strong>Website:</strong> www.jeremyrose.com
            </p>
          </div>
        </div>
      </div>
 
      {/* pagination */}
      <div>
        <table className="w-full mt-7">
          <thead className="bg-white p-8 h-[50px] border-b border-t border-gray-300">
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={selectedIds.length === data.length}
                  onChange={handleSelectAll}
                  className="accent-black w-4 h-4 cursor-pointer"
                />
              </th>
              <th className="text-center">Name</th>
              <th className="text-center">Age</th>
              <th className="text-center">Email</th>
            </tr>
          </thead>
          <tbody> 
            {data?.slice((currentPage-1)* limit, limit*currentPage)?.map((data)=>(
              <>
                <tr key={data.index}>
                  <td className="px-3 text-center border-gray-300 border-b">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(data.index)}
                      onChange={() => selectedIdsFunc(data.index)}
                      className="accent-black w-4 h-4 cursor-pointer"
                    />
                  </td>
                  <td className="px-3 py-3 text-center border-gray-300 border-b">
                    {data.name}
                  </td>
                  <td className="px-3 text-center border-gray-300 border-b">
                    {data.age}
                  </td>
                  <td className="px-3 text-center border-gray-300 border-b">
                    {data.email}
                  </td>
                </tr>
              </>
            ))}
          </tbody>
          <tfoot className="bg-gray-50">
            <tr>
              <td colSpan={4} className="p-3">
                <div className="flex justify-between items-center text-sm text-gray-600">
                 
                 <div>
                 <select onChange={(e) => {setLimit(Number(e.target.value)); setCurrentPage(1) }}>
                  <option value={10}>10</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                 </select>

                 </div>

                  <div className="flex items-center gap-5">
                    <Pagination currentPage={currentPage} totalPage={Math.ceil(total/limit)}  setCurrentPage={setCurrentPage}/>

                     <span>Showing {((currentPage-1)* limit) +1 } to {Math.min(limit*currentPage, total )} of {total} entries</span>
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
