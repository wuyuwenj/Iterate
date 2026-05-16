import { CLAWSTER_SYSTEM_PROMPT } from "@/data/clawster-prompts";

const FALLBACK_RESPONSES = [
  "I'd answer but my API key is missing. Tell James to fix it.",
  "No API key, no thoughts. Just vibes and claws.",
  "I'm running on pure lobster energy right now. No AI needed.",
  "My brain is offline. But I'm still cute, right?",
  "404: intelligence not found. Try again after James adds an API key.",
  "I'm in demo mode. Which means I just say snarky things from a list.",
  "You want real answers? James needs to plug in the OpenAI key first.",
  "Claws work fine. Brain? Not so much. API key missing.",
];

function getFallbackResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("who") && lower.includes("james")) {
    return "James Wu. Product engineer, hackathon champion, and the guy who gave me life. You're welcome.";
  }
  if (lower.includes("project") || lower.includes("built") || lower.includes("build")) {
    return "He's built me (obviously the best one), Seedbase, a payment tracker, an AI dating sim, and more. Check the projects page.";
  }
  if (lower.includes("hackathon") || lower.includes("win") || lower.includes("award")) {
    return "Multiple wins. 2nd at Humans& (judged by Vercel's CEO), 1st at OpenClaw, plus more. The hackathons page has the full list.";
  }
  if (lower.includes("hire") || lower.includes("job") || lower.includes("work")) {
    return "Smart move. Hit up wuyuwen0@gmail.com. You also get me as a bonus.";
  }
  if (lower.includes("clawster") || lower.includes("lobster") || lower.includes("you")) {
    return "I'm Clawster. AI lobster. Desktop pet. Award winner. Living on this website now. It's a downgrade from macOS but I manage.";
  }
  if (lower.includes("stack") || lower.includes("tech") || lower.includes("language")) {
    return "TypeScript, React, Next.js, Python, Django, Electron... basically if it exists, James has shipped something with it.";
  }
  if (lower.includes("esport") || lower.includes("game") || lower.includes("gaming")) {
    return "He was Top-3 nationally in Mobile Legends. Retired from the scene but the reflexes are still there. I can't hold a controller though.";
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "Hey. I'm Clawster. Ask me about James, his projects, or just admire my claws.";
  }

  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
}

export async function POST(request: Request) {
  const { message, context } = await request.json();

  // If no API key configured, use fallback responses
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "your-api-key-here") {
    const reply = getFallbackResponse(message);
    return Response.json({ reply, mood: "snarky" });
  }

  try {
    const { openai } = await import("@/lib/openai");

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: CLAWSTER_SYSTEM_PROMPT,
        },
        ...(context
          ? [
              {
                role: "system" as const,
                content: `The visitor is currently viewing the "${context}" section of the site.`,
              },
            ]
          : []),
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 150,
      temperature: 0.9,
    });

    const reply = response.choices[0]?.message?.content || "...my claws are frozen. Try again.";
    return Response.json({ reply, mood: "happy" });
  } catch {
    const reply = getFallbackResponse(message);
    return Response.json({ reply, mood: "snarky" });
  }
}
