import React from "react";

function Pagination({
  currentPage,
  totalPage,
  setCurrentPage,
}: {
  currentPage: number;
  totalPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}) {
  const pagination = [];

  if (totalPage <= 5) {
    for (let i = 1; i <= totalPage; i++) {
      pagination.push(i);
    }
  } else {
    pagination.push(1);

    if (currentPage > 3) {
      pagination.push("...");
    }

    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPage - 1, currentPage + 1);
      i++
    ) {
      pagination.push(i);
    }

    if (currentPage < totalPage - 2) {
      pagination.push("...");
    }

    pagination.push(totalPage);
  }

  return (
    <div className="flex gap-2">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((p: number) => p - 1)}
      >
        Prev
      </button>
      {pagination?.map((data, index) => (
        <div key={index} onClick={()=>setCurrentPage(Number(data))}>{data === "..." ? <span>...</span> : data}</div>
      ))}
      <button
        disabled={currentPage === totalPage}
        onClick={() => setCurrentPage((p: number) => p + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
