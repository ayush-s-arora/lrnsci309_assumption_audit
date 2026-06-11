import { NextRequest } from "next/server";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        {
          error: "GEMINI_API_KEY is not configured on the server environment. Please define it in your environment settings.",
        },
        { status: 500 }
      );
    }

    const { type, baseline, revised, moduleName, context } = await request.json();

    let prompt = "";
    if (type === "demo") {
      prompt = `You are an expert tutor for the Northwestern University course LRN_SCI 309-0 / COMP_SCI 311-0 (Assumption Audit).
A student is trying out a "Demo Audit" on the homepage. They have written this baseline belief/assumption about makerspaces or accessibility:
"${baseline}"

Critique this assumption based on critical disability studies, accessibility, and co-design principles. Then, suggest a revised, more inclusive version of this assumption that they can take forward.
Keep it concise, engaging, and clear (under 120 words). Do not use markdown headers (# or ##).`;
    } else {
      prompt = `You are an expert tutor for the Northwestern University course LRN_SCI 309-0 / COMP_SCI 311-0 (Assumption Audit).
Review the following student submission for the module: "${moduleName}".

Module Context:
${context || ""}

Student's Baseline Assumption:
"${baseline}"

Student's Revised Assumption (after completing the module activities and readings):
"${revised}"

Provide constructive, academic feedback (around 150 words) on their reflection:
1. Praise what they got right (e.g., shifting from a medicalized savior model of disability to a social/co-design model, recognizing material/technological limits, centering disabled expertise).
2. Push their thinking further with a question or critical angle based on the module readings.
Keep the tone encouraging, intellectual, and direct. Do not use markdown headers (# or ##), but you can use bold text or bullet points.`;
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      }
    });

    const text = response.text;
    if (!text) {
      return Response.json({ error: "Invalid response format received from Gemini API." }, { status: 502 });
    }

    return Response.json({ feedback: text.trim() });
  } catch (error: any) {
    return Response.json({ error: error?.message || "Internal Server Error" }, { status: 500 });
  }
}
