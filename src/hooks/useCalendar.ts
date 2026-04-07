"use client"

import {useState,useEffect} from "react"

import {
NoteMap,
CalendarHook
}
from "@/types/calendar"

export default function useCalendar():CalendarHook{

const [startDate,setStartDate]=
useState<Date|null>(null)

const [endDate,setEndDate]=
useState<Date|null>(null)

const [selectedDate,setSelectedDate]=
useState<Date|null>(null)

const [notes,setNotes]=
useState<NoteMap>({})

useEffect(()=>{

const saved=
localStorage.getItem("calendar-notes")

if(saved){

setNotes(JSON.parse(saved))

}

},[])

return{

startDate,
endDate,
selectedDate,
notes,
setStartDate,
setEndDate,
setSelectedDate,
setNotes

}

}