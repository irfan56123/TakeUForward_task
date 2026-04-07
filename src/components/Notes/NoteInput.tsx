import { useState } from "react"

export const NoteInput = ({ onSave, theme }: { onSave: (text: string) => void, theme: any }) => {
  const [text, setText] = useState("")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (!text.trim()) return
    onSave(text)
    setText("")
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="flex flex-col gap-4">
      <div style={{ position: "relative" }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?..."
          className="w-full min-h-[150px] resize-none rounded-[18px] p-4 text-[0.9rem] outline-none transition-all duration-200"
          style={{
            background: theme.inputBg, border: `1px solid ${theme.cardBorder}`, color: theme.textPrimary,
            lineHeight: 1.6, backdropFilter: "blur(10px)", boxSizing: "border-box"
          }}
        />
        <span style={{ position: "absolute", bottom: 12, right: 16, fontSize: "0.65rem", color: theme.textMuted }}>
          {text.length} characters
        </span>
      </div>

      <button
        onClick={handleSave}
        style={{
          background: saved ? "linear-gradient(135deg, #10b981, #059669)" : "linear-gradient(135deg, #7c3aed, #a855f7)",
          boxShadow: saved ? "0 4px 15px rgba(16,185,129,0.3)" : "0 4px 15px rgba(124,58,237,0.3)",
        }}
        className="text-white border-none rounded-[12px] p-3 text-[0.85rem] font-bold cursor-pointer flex items-center justify-center gap-2 transition-all duration-300"
      >
        {saved ? "✓ Added!" : "Save Note"}
      </button>
    </div>
  )
}