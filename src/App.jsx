import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RaterProvider } from "./RaterContext.jsx";
import ConsentScreen from "./screens/ConsentScreen.jsx";
import RatingScreen from "./screens/RatingScreen.jsx";
import DoneScreen from "./screens/DoneScreen.jsx";
import AdminScreen from "./screens/AdminScreen.jsx";

export default function App() {
  return (
    <RaterProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ConsentScreen />} />
          <Route path="/rate/:step" element={<RatingScreen />} />
          <Route path="/done" element={<DoneScreen />} />
          <Route path="/admin" element={<AdminScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </RaterProvider>
  );
}
