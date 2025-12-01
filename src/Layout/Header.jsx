import React from 'react'
import { useState } from 'react'
import {Search , } from "lucide-react"
import { FaRegCalendar } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";
import { FaRegComment } from "react-icons/fa";


const Header = () => {
   const [query, setQuery]= useState("")

   const handleSearch = (e) =>{
    setQuery(e.target.value);
    console.log("searching for", e.target.value)

   }

  return (<div className='top-0'>
  <nav className='flex items-center justify-between m-2 bg-white-rounded-2xl mt-0  gap-10'>
      <div className='flex items-center font-semibold text-blue-600 m-2'> DashBoardOverview </div>
      <div className='flex item-center relative shadow-bg w-full md:w-1/2 '>
        <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-500 ' />
        <input
          type="search"
          placeholder=" Search here..."
          value={query}
          onChange={handleSearch}
          className='w-full pl-8 pr-4 rounded-3xl py-2 bg-shadow' />

      </div>
      <div className='flex items-center space-x-4 gap-7 shadow-sm p-4 top-0'>
      <div className='flex items-center justify-center text-blue-500  h-6 w-20 gap-2 '><FaRegCalendar /> 30 May</div>
      <div className='flex items-center justify-center text-blue-500  text-2xl h-6 w-6  '><CiBellOn />
      </div>
      <div className='flex items-center justify-center bg-shadow h-6 text-blue-500 w-6 '><FaRegComment />
 </div>
      </div>
    </nav>
     </div>
  )
}

export default Header;