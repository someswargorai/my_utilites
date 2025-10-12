"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Page() {
  return (
    <div className="min-h-screen bg-[#ffffe6] flex flex-col md:grid md:grid-cols-2">
      {/* Left side image */}
      <div className="hidden md:flex justify-center items-center ">
        <Image
          src="/Young.png"
          width={450}
          height={250}
          alt="Login Illustration"
          className="animate-pulse-slow"
        />
      </div>

      {/* Right side form */}
      <div className="flex justify-center items-center flex-col p-6">
        <form className="bg-white shadow-lg rounded-2xl p-8 flex flex-col gap-5 w-[90%] sm:w-[400px] md:w-[380px] lg:w-[420px] transition-all duration-300 hover:shadow-2xl">
          <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
            Welcome Back
          </h1>
          <p className="text-center text-gray-500 mb-4">
            Sign in to continue your journey 🚀
          </p>

          <input
            type="email"
            placeholder="Email"
            className="p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
          />

          <input
            type="password"
            placeholder="Password"
            className="p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
          />

          <button
            type="submit"
            className="p-4 bg-gradient-to-r from-blue-400 to-cyan-400 text-white font-semibold rounded-lg shadow-md hover:from-blue-500 hover:to-cyan-500 transform hover:scale-105 transition duration-300 ease-in-out"
          >
            Log In
          </button>

          <div className="text-center mt-2">
            <Link
              href="/auth/register"
              className="text-blue-500 hover:text-blue-700 transition duration-200 underline"
            >
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Page;
