import { buildTwinSystemPrompt, TWIN_MODEL } from "@/lib/twin";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const MAX_MESSAGES = 16;
const MAX_CONTENT_LENGTH = 2000;

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as ChatMessage;
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string"
  );
}

function extractDeltaText(payload: unknown) {
  if (!payload || typeof payload !== "object") return "";
  const choices = (payload as { choices?: Array<{ delta?: { content?: unknown } }> })
    .choices;
  const content = choices?.[0]?.delta?.content;
  return typeof content === "string" ? content : "";
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "The digital twin is not configured." },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const rawMessages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return Response.json({ error: "A message is required." }, { status: 400 });
  }

  const messages = rawMessages.filter(isChatMessage).slice(-MAX_MESSAGES).map((message) => ({
    role: message.role,
    content: message.content.trim().slice(0, MAX_CONTENT_LENGTH),
  }));

  if (messages.length === 0 || messages[messages.length - 1]?.role !== "user") {
    return Response.json(
      { error: "The latest message must come from the visitor." },
      { status: 400 },
    );
  }

  const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Sandeep Satapathy Digital Twin",
    },
    body: JSON.stringify({
      model: TWIN_MODEL,
      stream: true,
      temperature: 0.4,
      max_tokens: 1200,
      reasoning: { effort: "low" },
      messages: [
        { role: "system", content: buildTwinSystemPrompt() },
        ...messages,
      ],
    }),
  });

  if (!upstream.ok || !upstream.body) {
    return Response.json(
      { error: "The digital twin could not answer just now." },
      { status: 502 },
    );
  }

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body!.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;

            const data = trimmed.slice(5).trim();
            if (!data || data === "[DONE]") continue;

            try {
              const text = extractDeltaText(JSON.parse(data));
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              // Ignore malformed keep-alive chunks from the upstream stream.
            }
          }
        }
      } catch {
        controller.enqueue(
          encoder.encode("\n\nThe digital twin connection was interrupted."),
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
