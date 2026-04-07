import React from "react";

type NavBtnProps = {
  onClick: () => void;
  children: React.ReactNode;
  accent?: boolean;
  theme: any; // Pass the theme object for consistent styling
};

export const NavBtn = ({ onClick, children, accent, theme }: NavBtnProps) => (
  <button
    onClick={onClick}
    style={{
      background: accent ? "linear-gradient(135deg, #7c3aed, #a855f7)" : theme.btnBase,
      border: `1px solid ${accent ? "transparent" : theme.btnBorder}`,
      borderRadius: 10,
      padding: "6px 14px",
      fontSize: "0.78rem",
      fontWeight: 600,
      color: accent ? "white" : theme.textPrimary,
      cursor: "pointer",
      letterSpacing: "0.03em",
      fontFamily: "system-ui, sans-serif",
      boxShadow: accent ? "0 4px 14px rgba(124,58,237,0.4)" : "none",
      transition: "all 0.18s ease",
      whiteSpace: "nowrap",
    }}
    onMouseEnter={(e) => {
      if (!accent) (e.currentTarget as HTMLButtonElement).style.background = theme.btnHover;
    }}
    onMouseLeave={(e) => {
      if (!accent) (e.currentTarget as HTMLButtonElement).style.background = theme.btnBase;
    }}
  >
    {children}
  </button>
);