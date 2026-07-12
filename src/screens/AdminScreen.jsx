import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS, PROMPTS, BLIND_KEY } from "../data.js";
import { supabase } from "../supabase.js";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;
const MEDALS = ["🥇", "🥈", "🥉", "4️⃣"];

function PasswordGate({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [wrong, setWrong] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onUnlock();
    } else {
      setWrong(true);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111827",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#1F2937",
          borderRadius: 16,
          padding: 28,
          width: "100%",
          maxWidth: 320,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 32, marginBottom: 8 }}>🔒</div>
        <h2 style={{ color: COLORS.white, fontSize: 18, margin: "0 0 16px" }}>Admin Access</h2>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setWrong(false);
          }}
          placeholder="Password"
          style={{
            width: "100%",
            boxSizing: "border-box",
            border: "1.5px solid #374151",
            borderRadius: 10,
            padding: "11px 14px",
            fontSize: 14,
            marginBottom: 12,
            background: "#111827",
            color: COLORS.white,
            outline: "none",
          }}
        />
        {wrong && (
          <div style={{ color: "#F87171", fontSize: 12, marginBottom: 12 }}>Wrong password</div>
        )}
        <button
          type="submit"
          style={{
            width: "100%",
            background: COLORS.yellow,
            color: COLORS.black,
            fontWeight: 800,
            border: "none",
            borderRadius: 12,
            padding: 12,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          Unlock
        </button>
      </form>
    </div>
  );
}

function Tabs({ active, onChange }) {
  const tabs = [
    ["leaderboard", "Leaderboard"],
    ["raters", "Raters"],
    ["notes", "Hindi Notes"],
  ];
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
      {tabs.map(([key, label]) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          style={{
            border: "none",
            borderRadius: 999,
            padding: "8px 16px",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            background: active === key ? COLORS.yellow : "#1F2937",
            color: active === key ? COLORS.black : COLORS.gray,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function LeaderboardTab({ ratings }) {
  const { modelStats, promptRows } = useMemo(() => {
    const wins = {};
    for (const r of ratings) {
      const key = BLIND_KEY[r.prompt_id]?.[r.picked_letter];
      if (!key) continue;
      wins[key] = (wins[key] || 0) + 1;
    }
    const total = Object.values(wins).reduce((a, b) => a + b, 0) || 1;
    const allModels = new Set();
    Object.values(BLIND_KEY).forEach((m) => Object.values(m).forEach((name) => allModels.add(name)));
    const modelStats = [...allModels]
      .map((name) => ({
        name,
        wins: wins[name] || 0,
        pct: ((wins[name] || 0) / total) * 100,
      }))
      .sort((a, b) => b.wins - a.wins);

    const promptRows = PROMPTS.map((p) => {
      const counts = {};
      ratings
        .filter((r) => r.prompt_id === p.id)
        .forEach((r) => {
          const model = BLIND_KEY[p.id]?.[r.picked_letter];
          if (model) counts[model] = (counts[model] || 0) + 1;
        });
      const ranked = Object.values(BLIND_KEY[p.id])
        .filter((v, i, arr) => arr.indexOf(v) === i)
        .map((name) => ({ name, count: counts[name] || 0 }))
        .sort((a, b) => b.count - a.count);
      return { prompt: p, ranked };
    });

    return { modelStats, promptRows };
  }, [ratings]);

  return (
    <div>
      <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
        {modelStats.map((m, i) => (
          <div
            key={m.name}
            style={{
              background: "#1F2937",
              borderRadius: 12,
              padding: "14px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{MEDALS[i] || "•"}</span>
              <div>
                <div style={{ color: COLORS.white, fontSize: 14, fontWeight: 700 }}>{m.name}</div>
                <div style={{ color: COLORS.gray, fontSize: 11 }}>{m.wins} wins</div>
              </div>
            </div>
            <div style={{ color: COLORS.yellow, fontSize: 22, fontWeight: 800 }}>
              {m.pct.toFixed(0)}%
            </div>
          </div>
        ))}
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ color: COLORS.gray, textAlign: "left" }}>
            <th style={{ padding: "6px 8px" }}>Prompt</th>
            <th style={{ padding: "6px 8px" }}>Shop</th>
            <th style={{ padding: "6px 8px" }}>Winner</th>
            <th style={{ padding: "6px 8px" }}>2nd</th>
            <th style={{ padding: "6px 8px" }}>3rd</th>
            <th style={{ padding: "6px 8px" }}>4th</th>
          </tr>
        </thead>
        <tbody>
          {promptRows.map(({ prompt, ranked }, i) => (
            <tr key={prompt.id} style={{ background: i % 2 === 0 ? "#1F2937" : "transparent" }}>
              <td style={{ padding: "6px 8px", color: COLORS.white }}>{prompt.id}</td>
              <td style={{ padding: "6px 8px", color: COLORS.gray }}>{prompt.shop}</td>
              <td style={{ padding: "6px 8px", color: COLORS.yellow }}>{ranked[0]?.name}</td>
              <td style={{ padding: "6px 8px", color: COLORS.gray }}>{ranked[1]?.name}</td>
              <td style={{ padding: "6px 8px", color: COLORS.gray }}>{ranked[2]?.name}</td>
              <td style={{ padding: "6px 8px", color: COLORS.gray }}>{ranked[3]?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RatersTab({ raters }) {
  const target = 10;
  const pct = Math.min(100, (raters.length / target) * 100);

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ color: COLORS.white, fontSize: 13, marginBottom: 6 }}>
          {raters.length} / {target} target raters
        </div>
        <div style={{ height: 6, background: "#1F2937", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: COLORS.orange }} />
        </div>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {raters.map((r) => (
          <div key={r.id} style={{ background: "#1F2937", borderRadius: 12, padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div style={{ color: COLORS.white, fontWeight: 700, fontSize: 14 }}>{r.name}</div>
              <div style={{ color: COLORS.gray, fontSize: 10 }}>
                {new Date(r.created_at).toLocaleDateString()}
              </div>
            </div>
            <div style={{ color: COLORS.gray, fontSize: 11, marginTop: 4 }}>
              {r.email} · {r.phone}
            </div>
            <div style={{ marginTop: 6, fontSize: 10, display: "flex", gap: 8 }}>
              <span style={{ color: COLORS.gray }}>Age {r.age}</span>
              <span style={{ color: "#34D399" }}>✓ Consent</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HindiNotesTab({ ratings, raters }) {
  const raterMap = useMemo(() => {
    const m = {};
    raters.forEach((r) => (m[r.id] = r.name));
    return m;
  }, [raters]);

  const grouped = useMemo(() => {
    const g = {};
    ratings
      .filter((r) => r.hindi_note && r.hindi_note.trim())
      .forEach((r) => {
        g[r.prompt_id] = g[r.prompt_id] || [];
        g[r.prompt_id].push(r);
      });
    return g;
  }, [ratings]);

  const promptIds = Object.keys(grouped);

  if (promptIds.length === 0) {
    return <div style={{ color: COLORS.gray, fontSize: 13 }}>No Hindi mistakes reported yet.</div>;
  }

  return (
    <div style={{ display: "grid", gap: 20 }}>
      {PROMPTS.filter((p) => grouped[p.id]).map((p) => (
        <div key={p.id}>
          <div style={{ color: COLORS.orange, fontWeight: 700, fontSize: 14, marginBottom: 8 }}>
            {p.id} — {p.shop} · {p.event}
          </div>
          {grouped[p.id].length > 1 && (
            <div style={{ color: COLORS.gray, fontSize: 11, marginBottom: 8 }}>
              {grouped[p.id].length} raters flagged this set
            </div>
          )}
          <div style={{ display: "grid", gap: 8 }}>
            {grouped[p.id].map((r) => (
              <div
                key={r.id}
                style={{
                  background: "#1F2937",
                  borderLeft: `3px solid ${COLORS.pink}`,
                  borderRadius: 8,
                  padding: 12,
                }}
              >
                <div style={{ color: COLORS.white, fontSize: 13 }}>"{r.hindi_note}"</div>
                <div style={{ color: COLORS.gray, fontSize: 11, marginTop: 6 }}>
                  — {raterMap[r.rater_id] || "Unknown rater"}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("leaderboard");
  const [raters, setRaters] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [ratersRes, ratingsRes] = await Promise.all([
        supabase.from("raters").select("*").order("created_at", { ascending: false }),
        supabase.from("ratings").select("*"),
      ]);
      setRaters(ratersRes.data || []);
      setRatings(ratingsRes.data || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#111827", padding: 20 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <h1 style={{ color: COLORS.yellow, fontSize: 20, fontWeight: 800, margin: 0 }}>
              FestiveScript Results
            </h1>
            <div style={{ color: COLORS.gray, fontSize: 12, marginTop: 4 }}>
              {raters.length} raters · {ratings.length} picks recorded
            </div>
          </div>
          <button
            onClick={() => navigate("/")}
            style={{
              background: "none",
              border: `1px solid ${COLORS.blue}`,
              color: COLORS.blue,
              borderRadius: 10,
              padding: "6px 12px",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            ← Exit
          </button>
        </div>

        <Tabs active={tab} onChange={setTab} />

        {loading ? (
          <div style={{ color: COLORS.gray, fontSize: 13 }}>Loading...</div>
        ) : (
          <>
            {tab === "leaderboard" && <LeaderboardTab ratings={ratings} />}
            {tab === "raters" && <RatersTab raters={raters} />}
            {tab === "notes" && <HindiNotesTab ratings={ratings} raters={raters} />}
          </>
        )}
      </div>
    </div>
  );
}

export default function AdminScreen() {
  const [unlocked, setUnlocked] = useState(false);
  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  return <Dashboard />;
}
