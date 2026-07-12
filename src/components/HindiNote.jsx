import { useState } from "react";
import { COLORS } from "../data.js";

export default function HindiNote({ value, onChange }) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      style={{
        background: COLORS.white,
        padding: 14,
        borderRadius: 12,
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
      }}
    >
      <label
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: COLORS.orange,
          display: "block",
          marginBottom: 8,
        }}
      >
        Is the Hindi text correct in all 4 posters? Note any mistakes (optional)
      </label>
      <textarea
        rows={2}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="e.g. Image B has wrong spelling in the headline..."
        style={{
          width: "100%",
          boxSizing: "border-box",
          border: `1.5px solid ${focused ? COLORS.orange : "#E5E7EB"}`,
          borderRadius: 10,
          padding: 10,
          fontSize: 13,
          resize: "none",
          fontFamily: "inherit",
          outline: "none",
          transition: "border-color 0.15s",
        }}
      />
    </div>
  );
}
