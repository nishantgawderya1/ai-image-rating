import { COLORS } from "../data.js";
import { useRater } from "../RaterContext.jsx";

export default function DoneScreen() {
  const { raterInfo } = useRater();
  const firstName = (raterInfo.name || "").split(" ")[0] || "there";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 24,
      }}
    >
      <div style={{ fontSize: 56 }}>🎊</div>
      <h2 style={{ color: COLORS.orange, fontWeight: 800, fontSize: 24, margin: "12px 0 8px" }}>
        Done, {firstName}!
      </h2>
      <p style={{ color: COLORS.gray, fontSize: 14, maxWidth: 300, lineHeight: 1.5 }}>
        Your picks are saved. You've just helped us compare how well AI models render Hindi text
        for real Indian shops.
      </p>
      <div
        style={{
          marginTop: 24,
          background: COLORS.white,
          borderRadius: 12,
          padding: "10px 18px",
          fontSize: 12,
          color: COLORS.gray,
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        FestiveScript · Josh Talks AI · July 2026
      </div>
    </div>
  );
}
