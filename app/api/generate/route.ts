

import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const { destination, budget, startDate, endDate, travelers } =
      await request.json();

    if (!destination || !budget || !startDate || !endDate || !travelers) {
      return NextResponse.json(
        { error: "Please provide all trip details." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are an expert travel planner.

Create a detailed travel itinerary using these details:

Destination: ${destination}
Total Budget: ₹${budget}
Start Date: ${startDate}
End Date: ${endDate}
Number of Travellers: ${travelers}

Create one object for each day of the trip.

Each object must contain:
- day: day number
- title: short title for the day
- morning: morning activities
- afternoon: afternoon activities
- evening: evening activities
- restaurant: local food or restaurant suggestion

Return ONLY a valid JSON array.
Do not include markdown code fences or extra text.

Make suggestions suitable for the given budget.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const responseText = response.text;

    if (!responseText) {
      throw new Error("Gemini returned an empty response.");
    }

    const startIndex = responseText.indexOf("[");
    const endIndex = responseText.lastIndexOf("]");

    if (startIndex === -1 || endIndex === -1) {
      throw new Error("Gemini did not return a valid JSON array.");
    }

    const itinerary = JSON.parse(
      responseText.substring(startIndex, endIndex + 1)
    );

    if (!Array.isArray(itinerary) || itinerary.length === 0) {
      throw new Error("Invalid itinerary received from Gemini.");
    }

    return NextResponse.json({
      success: true,
      itinerary,
    });

  } catch (error) {
    console.error("GEMINI API ERROR:", error);

    return NextResponse.json(
      {
        error: error instanceof Error
          ? error.message
          : "Unknown server error",
      },
      { status: 500 }
    );
  }
}
