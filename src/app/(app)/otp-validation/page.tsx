"use client";

import React, { ChangeEvent, ClipboardEvent, FocusEvent, KeyboardEvent, useRef } from "react";

function Page() {
  const inputRef = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index:number) => {
    const value = e.target.value;

    if (value && index < inputRef.current.length - 1) {
      inputRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>, index:number) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text");
    const digits = paste.split("").slice(0, 6);

    digits.forEach((digit, i) => {
      const input = inputRef.current[index + i];
      if (input) {
        input.value = digit;
      }
    });

    const next = inputRef.current[index + digits.length - 1];
    if (next) next.focus();
  };

  const handleOtpKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !(e.target as HTMLInputElement)?.value && index > 0) {
      inputRef.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRef.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < inputRef.current.length - 1) {
      e.preventDefault();
      inputRef.current[index + 1]?.focus();
    }
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    e.target.setSelectionRange(1, 1);
  };
  
  return (
    <div className="min-h-screen flex justify-center items-center gap-2">
      {Array.from({ length: 6 }, (_, index) => (
        <input
          key={index}
          type="text"
          ref={(el:HTMLInputElement | null) => {inputRef.current[index] = el}}
          maxLength={1}
          onChange={(e) => handleChange(e, index)}
          onPaste={(e) => handlePaste(e, index)}
          onKeyDown={(e) => handleOtpKeyDown(e, index)}
          onFocus={handleFocus}
          className="w-12 h-12 text-center text-lg border-2 border-gray-400 rounded-md focus:border-blue-500 outline-none transition-all duration-150"
        />
      ))}
    </div>
  );
}

export default Page;
