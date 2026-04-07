import React from "react"

export type NoteMap = {
  [key: string]: string[]; // Now it knows to expect an array of notes
};

export type CalendarHook={

startDate:Date | null

endDate:Date | null

selectedDate:Date | null

notes:NoteMap

setStartDate:
React.Dispatch<React.SetStateAction<Date|null>>

setEndDate:
React.Dispatch<React.SetStateAction<Date|null>>

setSelectedDate:
React.Dispatch<React.SetStateAction<Date|null>>

setNotes:
React.Dispatch<React.SetStateAction<NoteMap>>

}