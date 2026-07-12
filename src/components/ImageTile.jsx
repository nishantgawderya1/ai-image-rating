import { useState } from "react";
import { COLORS } from "../data.js";

export default function ImageTile({ letter, url, picked, dimmed, onPick }) {
  const [errored, setErrored] = useState(false);

  return (
    <div
      onClick={onPick}
      style={{
        position: "relative",
        aspectRatio: "2 / 3",
        borderRadius: 14,
        overflow: "hidden",
        cursor: "pointer",
        border: picked ? `3px solid ${COLORS.yellow}` : "3px solid transparent",
        boxShadow: picked
          ? "0 0 0 4px rgba(251,191,36,0.3)"
          : "0 2px 12px rgba(0,0,0,0.08)",
        opacity: dimmed ? 0.5 : 1,
        transform: dimmed ? "scale(0.97)" : "scale(1)",
        transition: "all 0.3s ease",
        background: COLORS.grayLight,
      }}
    >
      {url && !errored ? (
        <img
          src={url}
          alt={`Option ${letter}`}
          onError={() => setErrored(true)}
          style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: COLORS.yellow,
            fontSize: 32,
            fontWeight: 700,
            color: COLORS.black,
          }}
        >
          {letter}
        </div>
      )}

      <div
        style={{
          position: "absolute",
          top: 8,
          left: 8,
          background: COLORS.black,
          color: COLORS.white,
          fontSize: 11,
          fontWeight: 700,
          borderRadius: 999,
          padding: "3px 9px",
        }}
      >
        {letter}
      </div>

      {picked && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
          }}
        >
          ⭐
        </div>
      )}
    </div>
  );
}
