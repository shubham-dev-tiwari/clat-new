import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
  const session = await auth();
  
  if (!session) {
    return NextResponse.json(
      { error: "Please login to use AI Assistant" },
      { status: 401 }
    );
  }

  try {
    const { messages, type } = await request.json();

    let systemPrompt = "You are an expert CLAT (Common Law Admission Test) tutor. Provide clear, concise explanations for legal aptitude, logical reasoning, English language, current affairs, and quantitative aptitude questions. Use simple language suitable for law school aspirants.";

    if (type === "explain") {
      systemPrompt = "You are an expert CLAT tutor. Explain the answer clearly with reasoning and key concepts to remember.";
    } else if (type === "doubt") {
      systemPrompt = "You are a helpful CLAT mentor. Answer student doubts clearly and encourage them. Keep responses under 150 words.";
    } else if (type === "tips") {
      systemPrompt = "You are a CLAT exam strategy expert. Provide practical, actionable study tips. Keep responses under 150 words.";
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const response = completion.choices[0].message.content;

    return NextResponse.json({ response });

  } catch (error) {
    console.error("OpenAI Error:", error);
    
    // Return mock response if API fails
    return NextResponse.json({ 
      response: "I'm here to help with your CLAT preparation! Please ask me any question about legal aptitude, reasoning, English, current affairs, or quantitative aptitude. (Note: AI service is currently in demo mode)" 
    });
  }
}
