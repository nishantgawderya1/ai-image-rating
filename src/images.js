// src/images.js — image URLs hosted on Supabase Storage.
//
// IMPORTANT: slots A/B/C/D must match the model defined in BLIND_KEY (src/data.js)
// for that prompt. The letter order is shuffled per prompt on purpose, so a given
// model sits in a different letter each set. Each URL below is placed in the slot
// whose BLIND_KEY model name matches the file name.
//
// Note: most files are .png, but P3/P5/P6/P7 "Gemini 3.1 Flash Image Preview" are .jpg.

const BASE =
  "https://xgcvqemnagatrthoezvf.supabase.co/storage/v1/object/public/Images%20AI%20Josh%20Talk%20PM%20Task/";

export const IMAGES = {
  // P1 → A:GPT Image 1, B:Gemini 2.5, C:Gemini 3.1, D:Recraft V3
  P1: {
    A: BASE + "P1%20GPT%20Image%201.png",
    B: BASE + "P1%20Gemini%202.5%20Flash%20Image.png",
    C: BASE + "P1%20Gemini%203.1%20Flash%20Image%20Preview.png",
    D: BASE + "P1%20Recraft%20V3.png",
  },
  // P2 → A:Gemini 2.5, B:Gemini 3.1, C:Recraft V3, D:GPT Image 1
  P2: {
    A: BASE + "P2%20Gemini%202.5%20Flash%20Image.png",
    B: BASE + "P2%20Gemini%203.1%20Flash%20Image%20Preview.png",
    C: BASE + "P2%20Recraft%20V3.png",
    D: BASE + "P2%20GPT%20Image%201.png",
  },
  // P3 → A:Gemini 3.1, B:Recraft V3, C:GPT Image 1, D:Gemini 2.5
  P3: {
    A: BASE + "P3%20Gemini%203.1%20Flash%20Image%20Preview.jpg",
    B: BASE + "P3%20Recraft%20V3.png",
    C: BASE + "P3%20GPT%20Image%201.png",
    D: BASE + "P3%20Gemini%202.5%20Flash%20Image.png",
  },
  // P4 → A:Recraft V3, B:GPT Image 1, C:Gemini 2.5, D:Gemini 3.1
  P4: {
    A: BASE + "P4%20Recraft%20V3.png",
    B: BASE + "P4%20GPT%20Image%201.png",
    C: BASE + "P4%20Gemini%202.5%20Flash%20Image.png",
    D: BASE + "P4%20Gemini%203.1%20Flash%20Image%20Preview.png",
  },
  // P5 → A:GPT Image 1, B:Gemini 3.1, C:Recraft V3, D:Gemini 2.5
  P5: {
    A: BASE + "P5%20GPT%20Image%201.png",
    B: BASE + "P5%20Gemini%203.1%20Flash%20Image%20Preview.jpg",
    C: BASE + "P5%20Recraft%20V3.png",
    D: BASE + "P5%20Gemini%202.5%20Flash%20Image.png",
  },
  // P6 → A:Gemini 2.5, B:Recraft V3, C:GPT Image 1, D:Gemini 3.1
  P6: {
    A: BASE + "P6%20Gemini%202.5%20Flash%20Image.png",
    B: BASE + "P6%20Recraft%20V3.png",
    C: BASE + "P6%20GPT%20Image%201.png",
    D: BASE + "P6%20Gemini%203.1%20Flash%20Image%20Preview.jpg",
  },
  // P7 → A:Gemini 3.1, B:GPT Image 1, C:Gemini 2.5, D:Recraft V3
  P7: {
    A: BASE + "P7%20Gemini%203.1%20Flash%20Image%20Preview.jpg",
    B: BASE + "P7%20GPT%20Image%201.png",
    C: BASE + "P7%20Gemini%202.5%20Flash%20Image.png",
    D: BASE + "P7%20Recraft%20V3.png",
  },
  // P8 → A:Recraft V3, B:Gemini 2.5, C:Gemini 3.1, D:GPT Image 1
  P8: {
    A: BASE + "P8%20Recraft%20V3.png",
    B: BASE + "P8%20Gemini%202.5%20Flash%20Image.png",
    C: BASE + "P8%20Gemini%203.1%20Flash%20Image%20Preview.png",
    D: BASE + "P8%20GPT%20Image%201.png",
  },
};
