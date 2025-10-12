"use client";
import React, { useState, useRef, MouseEvent } from "react";

export default function Page() {
  const [open, setOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string[]>([]);
  const selectRef = useRef<HTMLDivElement | null>(null);

const options = [
  { label: "Rahul Sharma", value: "rahul-sharma" },
  { label: "Priya Verma", value: "priya-verma" },
  { label: "Rohan Mehta", value: "rohan-mehta" },
  { label: "Sneha Patel", value: "sneha-patel" },
  { label: "Vikram Singh", value: "vikram-singh" },
  { label: "Ananya Gupta", value: "ananya-gupta" },
  { label: "Karan Das", value: "karan-das" },
  { label: "Ishita Nair", value: "ishita-nair" },
  { label: "Arjun Bhat", value: "arjun-bhat" },
  { label: "Tanya Roy", value: "tanya-roy" },
  { label: "Manish Pillai", value: "manish-pillai" },
  { label: "Neha Iyer", value: "neha-iyer" },
  { label: "Rahul Sen", value: "rahul-sen" },
  { label: "Divya Reddy", value: "divya-reddy" },
  { label: "Sahil Kapoor", value: "sahil-kapoor" },
  { label: "Meera Joshi", value: "meera-joshi" },
  { label: "Aditya Rao", value: "aditya-rao" },
  { label: "Simran Kaur", value: "simran-kaur" },
  { label: "Nikhil Menon", value: "nikhil-menon" },
  { label: "Kavya Desai", value: "kavya-desai" },
  { label: "Ravi Malhotra", value: "ravi-malhotra" },
  { label: "Aisha Khan", value: "aisha-khan" },
  { label: "Deepak Sinha", value: "deepak-sinha" },
  { label: "Shruti Das", value: "shruti-das" },
  { label: "Gaurav Tiwari", value: "gaurav-tiwari" },
  { label: "Pooja Chawla", value: "pooja-chawla" },
  { label: "Amit Joshi", value: "amit-joshi" },
  { label: "Ritika Mishra", value: "ritika-mishra" },
  { label: "Suresh Pillai", value: "suresh-pillai" },
  { label: "Lata Shetty", value: "lata-shetty" },
];


  const handleSelect = (value: string) => {
    setSelectedValue((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const cancelSelection = (value: string) => {
    setSelectedValue((prev) => prev.filter((v) => v !== value));
  };

  const mouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
      setOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <div
        className="border relative rounded-md w-[250px] p-2 min-h-[40px] flex flex-wrap gap-2 items-center bg-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
        onClick={() => setOpen(true)}
        onMouseDown={mouseDown}
        ref={selectRef}
      >
        {selectedValue.length > 0 ? (
          selectedValue.map((data, index) => (
            <div
              key={index}
              className="flex gap-2 items-center bg-blue-100 border border-blue-300 text-blue-800 text-sm px-2 py-1 rounded-lg hover:bg-blue-200 transition"
            >
              <p className="truncate">{data}</p>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  cancelSelection(data);
                }}
                className="cursor-pointer font-bold hover:text-red-500 transition"
              >
                ✕
              </span>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm ml-1">Select name...</p>
        )}

        {open && (
          <div className="absolute top-[110%] left-0 w-full max-h-[250px] overflow-y-auto p-2 border rounded-md bg-white shadow-lg z-10">
            {options.map((item, index) => (
              <p
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(item.value);
                }}
                className={`p-2 rounded-md text-sm ${
                  selectedValue.includes(item.value)
                    ? "bg-blue-100 text-blue-800 font-medium"
                    : "hover:bg-gray-100"
                } cursor-pointer transition`}
              >
                {item.label}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
