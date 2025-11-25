"use client"

import React, { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { SendIcon } from 'lucide-react';

export default function page() {
  const [reciver , setreciver] = useState("");
  const router = useRouter();



  return (
   <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100 p-4">
  
        <div className="flex items-center gap-3 p-4 border border-white/30 bg-white/40 backdrop-blur-xl 
        shadow-xl rounded-full">
        <h3 className='text-center text-lg  font-bold text-primary-200'>to whom you want talk</h3>
          <input
            className="px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-white/40
            shadow-sm w-72 text-gray-700 placeholder-gray-500
            focus:ring-2 focus:ring-purple-500 focus:outline-none 
            focus:bg-white transition-all"
            placeholder="Enter username"
            value={reciver}
            name="username"
            onChange={(e)=> setreciver(e.target.value)}
          />
  
          <button
            className="p-3 rounded-full bg-purple-600 text-white shadow-md hover:bg-purple-700 
            active:scale-95 transition-all"
            onClick={()=> router.push(`/chat/${reciver}`)}
          >
            <SendIcon size={18} />
          </button>
  
        </div>
  
      </div>
  )
}
