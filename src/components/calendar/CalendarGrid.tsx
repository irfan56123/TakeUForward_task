"use client"

import { useEffect, useState } from "react"
import { setMonth, setYear, format } from "date-fns"
import { generateCalendarDays } from "@/utils/dateUtils"
import { CalendarHook } from "@/types/calendar"
import DateCell from "./DateCell"
import { NavBtn } from "./NavButton"
import { CalendarHeader } from "./CalendarHeader"

export default function CalendarGrid({ calendar, currentMonth, setCurrentMonth }: any) {
  const { startDate, endDate, selectedDate, setSelectedDate, setStartDate, setEndDate } = calendar
  const [dark, setDark] = useState(false)
  const days = generateCalendarDays(currentMonth)

  // --- Theme Object (Consolidated for easy access) ---
  const theme = {
    bg: dark ? "linear-gradient(160deg, #0f0c1a 0%, #1a1428 50%, #0d1117 100%)" : "linear-gradient(160deg, #fdfcff 0%, #f0eeff 50%, #faf8ff 100%)",
    cardBg: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.85)",
    cardBorder: dark ? "rgba(255,255,255,0.08)" : "rgba(139,92,246,0.15)",
    textPrimary: dark ? "#f0eeff" : "#1e1040",
    textMuted: dark ? "#7c6fa0" : "#9b8ec4",
    btnBase: dark ? "rgba(255,255,255,0.06)" : "rgba(139,92,246,0.08)",
    btnHover: dark ? "rgba(255,255,255,0.1)" : "rgba(139,92,246,0.15)",
    btnBorder: dark ? "rgba(255,255,255,0.1)" : "rgba(139,92,246,0.2)",
  }

  // --- Handlers ---
  function handleDateClick(day: Date) {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day); setEndDate(null); setSelectedDate(day);
      return;
    }
    if (day > startDate) { setEndDate(day); } 
    else { setEndDate(startDate); setStartDate(day); }
    setSelectedDate(day);
  }

  return (
    <div style={{ background: theme.bg, minHeight: "auto", padding: "clamp(8px, 2vw, 28px) clamp(4px, 1vw, 24px)", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", overflowX: "hidden" }}>
      
      {/* Decorative Orb */}
      <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: dark ? "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)" : "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ background: theme.cardBg, border: `1px solid ${theme.cardBorder}`, borderRadius: 24, padding: "24px", backdropFilter: "blur(20px)", width: "100%", maxWidth: "1000px", position: "relative", boxSizing: "border-box" }}>
        
        {/* Top Gradient Line */}
        <div style={{ position: "absolute", top: 0, left: 24, right: 24, height: 2, background: "linear-gradient(90deg, #7c3aed, #a855f7, #ec4899)" }} />

        {/* Header Section */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
          
          {/* Left Controls */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setDark(!dark)} style={{ background: dark ? "linear-gradient(135deg, #fbbf24, #f59e0b)" : "linear-gradient(135deg, #4f46e5, #7c3aed)", border: "none", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: dark ? "0 4px 12px rgba(251,191,36,0.4)" : "0 4px 12px rgba(124,58,237,0.4)" }}>
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
            <NavBtn theme={theme} onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><PrevIcon /> Prev</span>
            </NavBtn>
            <NavBtn theme={theme} accent onClick={() => { const t = new Date(); setCurrentMonth(t); setSelectedDate(t); setStartDate(t); setEndDate(null); }}>Today</NavBtn>
          </div>

          <CalendarHeader 
            currentMonth={currentMonth} 
            dark={dark} 
            theme={theme}
            onMonthChange={(e) => setCurrentMonth(setMonth(currentMonth, parseInt(e.target.value)))}
            onYearChange={(e) => setCurrentMonth(setYear(currentMonth, parseInt(e.target.value)))}
          />

          {/* Right Controls */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <NavBtn theme={theme} onClick={() => setStartDate(null)}>
               <span style={{ display: "flex", alignItems: "center", gap: 4 }}><CloseIcon /> Start</span>
            </NavBtn>
            <NavBtn theme={theme} onClick={() => { setEndDate(null); setSelectedDate(startDate); }}>
               <span style={{ display: "flex", alignItems: "center", gap: 4 }}><CloseIcon /> End</span>
            </NavBtn>
            <NavBtn theme={theme} onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>Next <NextIcon /></span>
            </NavBtn>
          </div>
        </div>

        {/* Range Indicator Pill */}
        {(startDate || endDate) && (
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <div style={{ background: dark ? "rgba(124,58,237,0.2)" : "rgba(124,58,237,0.08)", border: `1px solid ${dark ? "rgba(167,139,250,0.3)" : "rgba(124,58,237,0.2)"}`, borderRadius: 999, padding: "5px 16px", display: "flex", alignItems: "center", gap: 8, fontSize: "0.75rem", color: dark ? "#c4b5fd" : "#7c3aed", fontWeight: 600 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#7c3aed" }} />
              {startDate ? format(startDate, "MMM d") : "—"} → {endDate ? format(endDate, "MMM d, yyyy") : "pick end date"}
            </div>
          </div>
        )}

        {/* Calendar Grid Logic */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 8 }}>
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <div key={day} style={{ textAlign: "center", fontSize: "0.72rem", fontWeight: 700, color: theme.textMuted, letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 0" }}>{day}</div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", background: dark ? "rgba(255,255,255,0.02)" : "rgba(139,92,246,0.03)", borderRadius: 16, padding: 6, border: `1px solid ${theme.cardBorder}` }}>
          {days.map((day) => (
            <DateCell key={day.toString()} day={day} currentMonth={currentMonth} startDate={startDate} endDate={endDate} selectedDate={selectedDate} onClick={handleDateClick} />
          ))}
        </div>
      </div>
    </div>
  )
}

// --- Icons (Keep them here or move to icons.tsx) ---
const SunIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="white" /><path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
const MoonIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="white" /></svg>
const PrevIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
const NextIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
const CloseIcon = () => <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>