import { useChat } from "@ai-sdk/react";
import { createFileRoute } from "@tanstack/react-router";
import { DefaultChatTransport } from "ai";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logo from "@/assets/glow-logo.png";
import { GlowShell, SectionTitle } from "@/components/GlowShell";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Beauty Friend — Natural Skincare Coach | GlowVerse" },
      {
        name: "description",
        content:
          "Chat with Glow Bestie, your AI natural skincare coach for Ayurvedic remedies, nutrition and glow habits.",
      },
      { property: "og:title", content: "Glow Bestie — GlowVerse AI Beauty Friend" },
      {
        property: "og:description",
        content: "Friendly AI guidance on homemade skincare, Ayurveda and wellness.",
      },
    ],
  }),
  component: ChatPage,
});

const starters = [
  "How do I fade acne marks naturally?",
  "Best homemade pack for oily skin in summer?",
  "What should I eat for glowing skin as a student?",
  "Build me a 7-day night routine with kitchen ingredients.",
];

function ChatPage() {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    if (!busy) inputRef.current?.focus();
  }, [busy]);

  async function submit(text: string) {
    const value = text.trim();
    if (!value || busy) return;
    setInput("");
    await sendMessage({ text: value });
  }

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="AI beauty friend"
        title="Glow Bestie is listening 💬"
        subtitle="Natural, homemade and Ayurvedic guidance — wellness advice only, not a medical diagnosis."
      />

      <div className="glow-card flex min-h-[60vh] flex-col p-5">
        <div className="flex-1 space-y-4 overflow-y-auto pr-1">
          {messages.length === 0 ? (
            <div className="py-8 text-center">
              <img
                src={logo}
                alt="Glow Bestie"
                width={72}
                height={72}
                loading="lazy"
                className="mx-auto size-16 animate-float"
              />
              <p className="mt-3 font-display text-xl">Ask me anything about natural glow</p>
              <div className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-2">
                {starters.map((starter) => (
                  <button
                    key={starter}
                    onClick={() => void submit(starter)}
                    className="rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {messages.map((message) => {
            const text = message.parts
              .map((part) => (part.type === "text" ? part.text : ""))
              .join("");
            const mine = message.role === "user";
            return (
              <div key={message.id} className={mine ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    mine
                      ? "max-w-[85%] rounded-3xl gradient-primary px-4 py-2.5 text-sm text-primary-foreground"
                      : "max-w-[90%] whitespace-pre-wrap text-sm leading-relaxed text-foreground"
                  }
                >
                  {text}
                </div>
              </div>
            );
          })}

          {status === "submitted" ? (
            <p className="animate-pulse text-sm text-muted-foreground">Thinking…</p>
          ) : null}
          {error ? (
            <p className="text-sm text-destructive">
              Something went wrong reaching Glow Bestie. Please try again in a moment.
            </p>
          ) : null}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submit(input);
          }}
          className="mt-4 flex items-end gap-2 rounded-3xl border border-border bg-card/70 p-2"
        >
          <textarea
            ref={inputRef}
            value={input}
            rows={2}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void submit(input);
              }
            }}
            placeholder="Ask about a remedy, ingredient or routine…"
            className="min-w-0 flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send message"
            className="grid size-10 shrink-0 place-items-center rounded-full gradient-primary text-primary-foreground disabled:opacity-50"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </GlowShell>
  );
}