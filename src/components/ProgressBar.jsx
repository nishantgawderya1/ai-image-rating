import { COLORS } from "../data.js";

export default function ProgressBar({ percent }) {
  return (
    <div
      style={{
        width: "100%",
        height: 4,
        borderRadius: 2,
        background: COLORS.grayLight,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${percent}%`,
          height: "100%",
          background: COLORS.orange,
          borderRadius: 2,
          transition: "width 0.3s ease",
        }}
      />
    </div>
  );
}
