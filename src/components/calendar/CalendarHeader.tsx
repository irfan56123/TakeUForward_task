import { format } from "date-fns";

type HeaderProps = {
  currentMonth: Date;
  onMonthChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onYearChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  dark: boolean;
  theme: any;
};

export const CalendarHeader = ({ currentMonth, onMonthChange, onYearChange, dark, theme }: HeaderProps) => {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 41 }, (_, i) => currentYear - 20 + i);

  const selectStyle: React.CSSProperties = {
    background: theme.btnBase,
    border: `1px solid ${theme.btnBorder}`,
    borderRadius: "10px",
    padding: "6px 10px",
    fontSize: "0.85rem",
    fontWeight: 600,
    color: theme.textPrimary,
    cursor: "pointer",
    outline: "none",
    fontFamily: "system-ui, sans-serif",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ display: "flex", gap: 6 }}>
        <select value={currentMonth.getMonth()} onChange={onMonthChange} style={selectStyle}>
          {months.map((m, i) => (
            <option key={m} value={i} style={{ color: "#000" }}>{m}</option>
          ))}
        </select>

        <select value={currentMonth.getFullYear()} onChange={onYearChange} style={selectStyle}>
          {years.map((y) => (
            <option key={y} value={y} style={{ color: "#000" }}>{y}</option>
          ))}
        </select>
      </div>

      <h2 style={{
        fontSize: "1.15rem",
        fontWeight: 800,
        fontFamily: "'Georgia', serif",
        background: dark ? "linear-gradient(135deg, #c4b5fd, #f0abfc)" : "linear-gradient(135deg, #7c3aed, #a855f7)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        margin: 0
      }}>
        {format(currentMonth, "MMMM yyyy")}
      </h2>
    </div>
  );
};