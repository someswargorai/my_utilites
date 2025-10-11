import React from "react";

const item = [
  {
    id: 1,
    name: "someswar",
  },{
    id: 2,
    name: "rahul"
  },{
    id: 3,
    name: "sayan"
  }
];
function page() {
  return <div>
    {item?.map((data,index)=>{
       if(data.name.startsWith('s')){
        return <p key={index}>{data.name}</p>
       }
    })}
  </div>;
}

export default page;
