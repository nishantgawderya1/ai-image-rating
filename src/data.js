export const COLORS = {
  orange: "#F97316", // primary — CTAs, active states, progress
  orangeDark: "#C2410C", // hover states, borders
  orangeLight: "#FED7AA", // backgrounds, tints
  yellow: "#FBBF24", // gold stars, winner badge, highlights
  pink: "#EC4899", // accent — tags, badges, secondary buttons
  blue: "#3B82F6", // accent — links, info states
  black: "#111827", // primary text
  gray: "#6B7280", // secondary text
  grayLight: "#F3F4F6", // card backgrounds
  white: "#FFFFFF",
  bg: "#FFF7ED", // warm orange-tinted page background
};

export const FONT_STACK = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

// Maps prompt_id + letter → model name (admin dashboard only, never shown to raters)
export const BLIND_KEY = {
  P1: { A: "GPT Image 1", B: "Gemini 2.5 Flash Image", C: "Gemini 3.1 Flash Image Preview", D: "Recraft V3" },
  P2: { A: "Gemini 2.5 Flash Image", B: "Gemini 3.1 Flash Image Preview", C: "Recraft V3", D: "GPT Image 1" },
  P3: { A: "Gemini 3.1 Flash Image Preview", B: "Recraft V3", C: "GPT Image 1", D: "Gemini 2.5 Flash Image" },
  P4: { A: "Recraft V3", B: "GPT Image 1", C: "Gemini 2.5 Flash Image", D: "Gemini 3.1 Flash Image Preview" },
  P5: { A: "GPT Image 1", B: "Gemini 3.1 Flash Image Preview", C: "Recraft V3", D: "Gemini 2.5 Flash Image" },
  P6: { A: "Gemini 2.5 Flash Image", B: "Recraft V3", C: "GPT Image 1", D: "Gemini 3.1 Flash Image Preview" },
  P7: { A: "Gemini 3.1 Flash Image Preview", B: "GPT Image 1", C: "Gemini 2.5 Flash Image", D: "Recraft V3" },
  P8: { A: "Recraft V3", B: "Gemini 2.5 Flash Image", C: "Gemini 3.1 Flash Image Preview", D: "GPT Image 1" },
};

export const PROMPTS = [
  { id: "P1", shop: "Mithai Shop", event: "Diwali", hindi: "दिवाली की मिठाइयाँ / 20% छूट" },
  { id: "P2", shop: "Sari Shop", event: "Diwali", hindi: "दिवाली धमाका सेल / 50% तक छूट" },
  { id: "P3", shop: "Coaching Institute", event: "New Admissions", hindi: "नई कक्षाएँ शुरू / अभी दाखिला लें" },
  { id: "P4", shop: "Gift Shop", event: "Raksha Bandhan", hindi: "रक्षाबंधन स्पेशल ऑफर / मुफ़्त मिठाई" },
  { id: "P5", shop: "Kirana Store", event: "Festive Season", hindi: "त्योहारों की सेल / होम डिलीवरी उपलब्ध" },
  { id: "P6", shop: "Electronics Store", event: "Independence Day", hindi: "स्वतंत्रता दिवस धमाका / हर खरीद पर उपहार" },
  { id: "P7", shop: "Jewellery Shop", event: "Dhanteras", hindi: "धनतेरस की शुभकामनाएँ / सोने पर छूट" },
  { id: "P8", shop: "Fashion Brand", event: "Navratri", hindi: "नवरात्रि स्पेशल / NEW COLLECTION" },
];

export const LETTERS = ["A", "B", "C", "D"];
