"use client"

import { useState } from "react"

import ImageBanner from "./ImageBanner"
import CalendarGrid from "./CalendarGrid"
import NotesPanel from "../Notes/NotesPanel"

import useCalendar from "@/hooks/useCalendar"

export default function Calendar() {
  const calendar = useCalendar()

  const {
    setStartDate,
    setEndDate,
    setSelectedDate
  } = calendar

  const [currentMonth, setCurrentMonth] = useState(new Date())

  return (
    /* 1. 'w-[95%]' mobile par 95% width rakhega.
       2. 'my-4' top aur bottom se thoda gap dega.
       3. 'flex flex-col' ensure karega ki components bina gap ke stack hon.
    */
    <div className="w-[95%] max-w-5xl mx-auto bg-white rounded-2xl md:rounded-xl shadow-lg overflow-hidden my-4 flex flex-col">
      
      {/* 1. Header Image */}
      <ImageBanner currentMonth={currentMonth} />

    
      <div className="p-4 border-b border-gray-100 flex justify-center md:justify-start bg-white">
        <button
          onClick={() => {
            setStartDate(null)
            setEndDate(null)
            setSelectedDate(null)
          }}
          className="px-6 py-2 border border-red-100 text-red-600 rounded-xl hover:bg-red-50 text-sm font-semibold transition-colors"
        >
          Clear Selection
        </button>
      </div>

     
    <div className="grid grid-cols-1 md:grid-cols-2 md:min-h-[600px] min-h-0 gap-0">
        <div className="border-b md:border-b-0 md:border-r border-gray-100">
          <CalendarGrid
            calendar={calendar}
            currentMonth={currentMonth}
            setCurrentMonth={setCurrentMonth}
          />
        </div>

        <div className="bg-gray-50/30">
          <NotesPanel calendar={calendar} />
        </div>
      </div>
    </div>
  )
}