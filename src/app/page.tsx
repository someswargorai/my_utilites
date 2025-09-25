"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function SmartPagination() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(10);

  useEffect(() => {
    axios.get(`http://localhost:3001/test?page=${page}`).then(res=>{
      setTotalPages(res.data.totalPages);
      setPage(res.data.page)
    })
  }, [page]);

  const pagination = getPagination(page, totalPages);

  return (
    <div style={{ marginTop: "20px" }}>
      <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
        Prev
      </button>

      {pagination.map((p, i) =>
        p === "..." ? (
          <span key={i} style={{ margin: "0 5px" }}>
            ...
          </span>
        ) : (
          <button
            key={i}
            onClick={() => setPage(p as number)}
            style={{
              fontWeight: p === page ? "bold" : "normal",
              margin: "0 5px",
            }}
          >
            {p}
          </button>
        )
      )}

      <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
        Next
      </button>
    </div>
  );
}

// helper function    // 1, 10
function getPagination(current: number, totalPages: number) {
  const pages: (number | string)[] = [];

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1); //1

    if (current > 3) pages.push("...");

    // current-1, current, current+1
    for (let i = Math.max(2, current - 1); i <= Math.min(totalPages - 1, current + 1); i++) {
      pages.push(i);
    }
    
    if (current < totalPages - 2) pages.push("...");

    pages.push(totalPages);
  }

  return pages;
}
