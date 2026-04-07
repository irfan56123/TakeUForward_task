"use client"

import { format } from "date-fns"
import { Calendar } from "lucide-react"

type Props = {
  currentMonth: Date
}

export default function ImageBanner({ currentMonth }: Props) {
  return (
    <div className="group relative h-64 md:h-96 w-full overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500">
      
      {/* Background Image with Zoom Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/image.jpg"
          alt="Month header"
          className="h-full w-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
        />
        {/* Layered Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-transparent to-transparent opacity-60" />
      </div>

      {/* Decorative Animated Elements */}
      <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-purple-500/20 blur-[100px] animate-pulse" />
      <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-pink-500/20 blur-[100px] animate-pulse" />

      {/* Main Content Container */}
      <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
        
        {/* Top Section: Badge & Icon */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md border border-white/20 transition-colors hover:bg-white/20">
            <Calendar className="h-4 w-4 text-purple-300" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/90">
              {format(new Date(), "eee, MMM do")}
            </span>
          </div>
          
          <div className="hidden md:block">
             <div className="h-1 w-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
          </div>
        </div>

        {/* Bottom Section: Branding & Date Card */}
        <div className="flex flex-col items-end justify-between gap-6 md:flex-row md:items-end">
          
          {/* Branding Left */}
          <div className="hidden space-y-2 md:block">
            <h3 className="text-sm font-medium tracking-widest text-white/60 uppercase">
              Workspace Overview
            </h3>
            <p className="max-w-[280px] text-lg font-light leading-relaxed text-white/90">
              Organize your <span className="font-bold text-purple-400">vision</span> for the month ahead.
            </p>
          </div>

          {/* Glassmorphic Date Card */}
          <div className="relative w-full md:w-auto">
            <div 
              className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-white/50 hover:bg-white/15 md:p-10 md:text-right"
            >
              {/* Internal Glow */}
              <div className="absolute -right-4 -top-4 h-24 w-24 bg-white/10 blur-2xl" />
              
              <p className="mb-1 text-xs font-black uppercase tracking-[0.4em] text-purple-300 drop-shadow-md md:text-sm">
                {format(currentMonth, "yyyy")}
              </p>
              <h2 className="bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-5xl font-black tracking-tighter text-transparent md:text-7xl">
                {format(currentMonth, "MMMM")}
              </h2>
              
              {/* Interactive Progress Line */}
              <div className="mt-4 hidden h-1.5 w-full overflow-hidden rounded-full bg-black/20 md:block">
                <div className="h-full w-0 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-1000 group-hover:w-full" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Subtle Top Border */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />
    </div>
  )
}