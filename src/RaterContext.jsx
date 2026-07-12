import { createContext, useContext, useState } from "react";

const RaterContext = createContext(null);

export function RaterProvider({ children }) {
  const [raterId, setRaterId] = useState(null);
  const [raterInfo, setRaterInfo] = useState({});
  const [picks, setPicks] = useState({});
  const [notes, setNotes] = useState({});
  const [completed, setCompleted] = useState(false);

  const value = {
    raterId,
    setRaterId,
    raterInfo,
    setRaterInfo,
    picks,
    setPicks,
    notes,
    setNotes,
    completed,
    setCompleted,
  };

  return <RaterContext.Provider value={value}>{children}</RaterContext.Provider>;
}

export function useRater() {
  const ctx = useContext(RaterContext);
  if (!ctx) throw new Error("useRater must be used within RaterProvider");
  return ctx;
}
