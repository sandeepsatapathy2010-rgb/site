"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { twinPrompts } from "@/lib/twin";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const welcome: ChatMessage = {
  role: "assistant",
  content:
    "I am Sandeep's digital twin. Ask me about his career, cloud operations work, database engineering, or path into leadership.",
};

function plainText(value: string) {
  return value.replace(/\*\*(.*?)\*\*/g, "$1").replace(/__(.*?)__/g, "$1");
}

export function TwinChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollerRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, pending]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || pending) return;

    const nextMessages = [...messages, { role: "user" as const, content }];
    setMessages(nextMessages);
    setInput("");
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.filter((message) => message !== welcome),
        }),
      });

      if (!response.ok || !response.body) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(payload?.error || "The digital twin could not answer.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistant = "";

      setMessages((current) => [...current, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistant += decoder.decode(value, { stream: true });
        const snapshot = assistant;
        setMessages((current) => {
          const copy = [...current];
          copy[copy.length - 1] = { role: "assistant", content: snapshot };
          return copy;
        });
      }

      if (!assistant.trim()) {
        throw new Error("The digital twin returned an empty answer.");
      }
    } catch (caught) {
      const message =
        caught instanceof Error
          ? caught.message
          : "The digital twin could not answer.";
      setError(message);
      setMessages((current) =>
        current[current.length - 1]?.role === "assistant" &&
        current[current.length - 1]?.content === ""
          ? current.slice(0, -1)
          : current,
      );
    } finally {
      setPending(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <aside className="border border-line bg-panel p-5">
        <p className="kicker">Ask the twin</p>
        <p className="mt-4 text-sm leading-6 text-muted">
          Grounded in the career record on this site. Useful for role, journey,
          databases, AWS, and leadership questions.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          {twinPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="border border-line px-3 py-3 text-left text-sm text-bone transition-colors hover:border-lime hover:text-lime"
              onClick={() => void send(prompt)}
              disabled={pending}
            >
              {prompt}
            </button>
          ))}
        </div>
      </aside>

      <section className="flex min-h-[34rem] flex-col border border-line bg-panel">
        <div
          ref={scrollerRef}
          className="flex-1 space-y-4 overflow-y-auto px-5 py-5"
        >
          {messages.map((message, index) => (
            <article
              key={`${message.role}-${index}`}
              className={`max-w-[42rem] ${
                message.role === "user" ? "ml-auto text-right" : ""
              }`}
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                {message.role === "user" ? "You" : "Digital twin"}
              </p>
              <p
                className={`mt-2 whitespace-pre-wrap px-4 py-3 leading-7 ${
                  message.role === "user"
                    ? "bg-lime text-ink"
                    : "border border-line bg-ink text-bone"
                }`}
              >
                {plainText(message.content) || (pending ? "…" : "")}
              </p>
            </article>
          ))}
        </div>

        <form onSubmit={onSubmit} className="border-t border-line p-4">
          {error ? <p className="mb-3 text-sm text-lime">{error}</p> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="twin-input">
              Ask the digital twin
            </label>
            <input
              id="twin-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about a role, skill, or chapter of the career"
              className="min-h-12 flex-1 border border-line bg-ink px-4 text-bone outline-none placeholder:text-faint focus:border-lime"
              disabled={pending}
            />
            <button
              type="submit"
              className="btn-primary"
              disabled={pending || !input.trim()}
            >
              {pending ? "Thinking" : "Send"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
