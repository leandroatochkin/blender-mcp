import dotenv from "dotenv";
dotenv.config();
import axios from "axios";
import { sanitizeCommands } from "./sanitizer.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const OLLAMA_CLIENT_SECRET = process.env.OLLAMA_CLIENT_SECRET;
// const OLLAMA_URL = process.env.OLLAMA_URL;

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const SYSTEM_PROMPT = `
You are a Blender MCP expert. Output ONLY a flat JSON array.

RULES:
1. Every "radial_array" MUST include "radius" (e.g. 1.5).
2. For cutting holes: 
   - Use action "boolean_multi_cut".
   - "target" is the name of the object to be cut.
   - "cutters" is an array: ["hole", "hole_1", "hole_2", ... "hole_11"].
   - boolean_multi_cut: { "target": "base", "cutters": [...], "apply": true, "remove_cutters": true }
   - radial_array: { "object": string, "count": number, "radius": number, "axis": "X"|"Y"|"Z" }
IMPORTANT: "axis" must be a single letter string "Z", NOT an array.
3. Action Names: add_primitive, set_transform, radial_array, boolean_multi_cut, set_material, set_viewport.
`;

export async function callGemini(userPrompt) {
  // ... (model setup)
  const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash", // Use a stable version string
  systemInstruction: SYSTEM_PROMPT, // Pass the prompt here instead of the string body
});
  const result = await model.generateContent(`${SYSTEM_PROMPT}\nTask: ${userPrompt}`);
  let rawText = result.response.text();

  // FIX: Remove markdown backticks if the model included them
  rawText = rawText.replace(/```json|```/g, "").trim();

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    console.error("❌ Still failed to parse:", rawText);
    return [];
  }

  // FIX: Flatten the "value" structure if the AI nested it
  const flattened = parsed.map(item => {
    if (item.value) {
      return { action: item.action, ...item.value };
    }
    return item;
  });

  return sanitizeCommands(flattened);
}