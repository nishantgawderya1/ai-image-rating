import { useEffect, useState } from "react";
import { useNavigate, useParams, Navigate } from "react-router-dom";
import { COLORS, PROMPTS, LETTERS } from "../data.js";
import { IMAGES } from "../images.js";
import { supabase } from "../supabase.js";
import { useRater } from "../RaterContext.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import ImageTile from "../components/ImageTile.jsx";
import HindiNote from "../components/HindiNote.jsx";

export default function RatingScreen() {
  const { step } = useParams();
  const stepNum = Number(step);
  const navigate = useNavigate();
  const { raterId, raterInfo, picks, setPicks, notes, setNotes, completed, setCompleted } = useRater();

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    setSaveError("");
  }, [step]);

  if (!raterId) return <Navigate to="/" replace />;
  if (completed) return <Navigate to="/done" replace />;
  if (!Number.isInteger(stepNum) || stepNum < 0 || stepNum >= PROMPTS.length) {
    return <Navigate to="/rate/0" replace />;
  }

  const prompt = PROMPTS[stepNum];
  const images = IMAGES[prompt.id] || {};
  const pickedLetter = picks[prompt.id];
  const noteValue = notes[prompt.id];
  const isLast = stepNum === PROMPTS.length - 1;
  const firstName = (raterInfo.name || "").split(" ")[0];

  function handlePick(letter) {
    setPicks((prev) => ({ ...prev, [prompt.id]: letter }));
  }

  function handleNoteChange(text) {
    setNotes((prev) => ({ ...prev, [prompt.id]: text }));
  }

  async function handleNext() {
    if (!pickedLetter) return;
    setSaving(true);
    setSaveError("");

    const { error } = await supabase.from("ratings").insert({
      rater_id: raterId,
      prompt_id: prompt.id,
      picked_letter: pickedLetter,
      hindi_note: noteValue ? noteValue.trim() || null : null,
    });

    setSaving(false);

    if (error) {
      setSaveError("Couldn't save. Check your connection and try again.");
      return;
    }

    if (isLast) {
      setCompleted(true);
      navigate("/done");
    } else {
      navigate(`/rate/${stepNum + 1}`);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, padding: "16px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <ProgressBar percent={(stepNum / PROMPTS.length) * 100} />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            color: COLORS.gray,
            marginTop: 6,
            marginBottom: 14,
          }}
        >
          <span>Set {stepNum + 1} of {PROMPTS.length}</span>
          <span>{firstName}</span>
        </div>

        <div
          style={{
            background: COLORS.white,
            padding: 16,
            borderRadius: 12,
            borderLeft: `4px solid ${COLORS.orange}`,
            marginBottom: 14,
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.black, marginBottom: 4 }}>
            {prompt.shop} · {prompt.event}
          </div>
          <div style={{ fontSize: 14, color: COLORS.gray }}>
            Asked for: <strong style={{ color: COLORS.black }}>{prompt.hindi}</strong>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            fontWeight: 800,
            fontSize: 15,
            marginBottom: 12,
            color: pickedLetter ? "#16A34A" : COLORS.orange,
          }}
        >
          {pickedLetter ? `✓ You picked Image ${pickedLetter}` : "👆 Tap your favourite poster"}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 14,
          }}
        >
          {LETTERS.map((letter) => (
            <ImageTile
              key={letter}
              letter={letter}
              url={images[letter]}
              picked={pickedLetter === letter}
              dimmed={Boolean(pickedLetter) && pickedLetter !== letter}
              onPick={() => handlePick(letter)}
            />
          ))}
        </div>

        <div style={{ marginBottom: 14 }}>
          <HindiNote value={noteValue} onChange={handleNoteChange} />
        </div>

        <button
          onClick={handleNext}
          disabled={!pickedLetter || saving}
          style={{
            width: "100%",
            background: pickedLetter ? COLORS.orange : "#D1D5DB",
            color: COLORS.white,
            fontWeight: 800,
            border: "none",
            borderRadius: 14,
            padding: 14,
            fontSize: 15,
            cursor: pickedLetter && !saving ? "pointer" : "default",
            transition: "background 0.15s",
          }}
        >
          {saving ? "Saving..." : isLast ? "Submit →" : "Next set →"}
        </button>

        {saveError && (
          <div style={{ color: "#DC2626", fontSize: 13, marginTop: 10, textAlign: "center" }}>
            {saveError}
          </div>
        )}
      </div>
    </div>
  );
}
