"use client"

import { format } from "date-fns"
import { CalendarHook } from "@/types/calendar"
import { NoteInput } from "./NoteInput"

export default function NotesPanel({ calendar }: { calendar: CalendarHook }) {
  const { selectedDate, startDate, endDate, notes, setNotes } = calendar
  const dark = false // Logic for theme can be passed here

  // --- Logic Helpers ---
  const dateKey = selectedDate ? format(selectedDate, "yyyy-MM-dd") : null
  const rawData = dateKey ? notes[dateKey] : []
  const savedNotesArray = Array.isArray(rawData) ? rawData : (rawData ? [rawData] : [])

  const handleSaveNote = (text: string) => {
    if (!dateKey) return
    const updated = { ...notes, [dateKey]: [...savedNotesArray, text.trim()] }
    setNotes(updated)
    localStorage.setItem("calendar-notes", JSON.stringify(updated))
  }

  // --- Theme Object ---
  const theme = {
    bg: dark ? "linear-gradient(160deg, #0f0c1a 0%, #1a1428 100%)" : "linear-gradient(160deg, #fdfcff 0%, #f0eeff 100%)",
    textPrimary: dark ? "#f0eeff" : "#1e1040",
    textMuted: dark ? "#7c6fa0" : "#9b8ec4",
    cardBorder: dark ? "rgba(255,255,255,0.08)" : "rgba(139,92,246,0.15)",
    inputBg: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)",
  }

  return (
    <div className="relative flex flex-col h-full overflow-hidden" 
         style={{ background: theme.bg, borderLeft: `1px solid ${theme.cardBorder}`, fontFamily: "system-ui, sans-serif" }}>
      
      <div style={{ height: "3px", background: "linear-gradient(90deg, #7c3aed, #a855f7, #ec4899)", flexShrink: 0 }} />

      <div className="flex flex-col flex-1 p-7 gap-6 overflow-y-auto">
        <Header theme={theme} />

        {!selectedDate ? (
          <EmptyState theme={theme} />
        ) : (
          <>
            <DateBanner startDate={startDate} endDate={endDate} selectedDate={selectedDate} />
            <NoteInput onSave={handleSaveNote} theme={theme} />
            <NotesList notes={savedNotesArray} theme={theme} />
          </>
        )}
      </div>
    </div>
  )
}

// --- Internal Sub-Components ---

const Header = ({ theme }: any) => (
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center shadow-lg">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
    </div>
    <div>
      <h2 style={{ color: theme.textPrimary }} className="text-[1.2rem] font-extrabold leading-none">Notes</h2>
      <p style={{ color: theme.textMuted }} className="text-[0.72rem] mt-1 font-medium">Capture your coding tips</p>
    </div>
  </div>
)

const DateBanner = ({ startDate, endDate, selectedDate }: any) => (
  <div className="bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] rounded-[20px] p-5 shadow-xl text-white">
    <p className="text-[0.65rem] uppercase tracking-widest opacity-80 mb-2 font-bold">
      {endDate ? "Schedule Range" : "Selected Date"}
    </p>
    <div className="flex items-center gap-2 flex-wrap text-[0.95rem] font-bold">
      {startDate ? (
        endDate ? (
          <>{format(startDate, "MMM d")} → {format(endDate, "MMM d, yyyy")}</>
        ) : format(startDate, "MMMM do, yyyy")
      ) : format(selectedDate, "PPP")}
    </div>
  </div>
)

const NotesList = ({ notes, theme }: any) => (
  <div className="flex flex-col gap-3">
    <p style={{ color: theme.textMuted }} className="text-[0.65rem] uppercase font-bold">Saved Notes</p>
    {notes.map((note: string, idx: number) => (
      <div key={idx} style={{ background: theme.inputBg, border: `1px dashed ${theme.cardBorder}` }} className="rounded-[16px] p-[14px]">
        <p style={{ color: theme.textPrimary }} className="text-[0.85rem] opacity-80 italic">"{note}"</p>
      </div>
    ))}
  </div>
)

const EmptyState = ({ theme }: any) => (
  <div className="flex flex-col items-center justify-center flex-1 text-center px-4">
    <div style={{ background: theme.inputBg }} className="w-16 h-16 rounded-[20px] flex items-center justify-center mb-5">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={theme.textMuted} strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="3" /><path d="M8 2v4M16 2v4M3 10h18" />
      </svg>
    </div>
    <h3 style={{ color: theme.textPrimary }} className="text-[1rem] font-bold mb-2">No Date Selected</h3>
    <p style={{ color: theme.textMuted }} className="text-[0.8rem] leading-relaxed">
      Select a date on your calendar to start <br /> writing or viewing notes.
    </p>
  </div>
)