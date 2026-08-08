import { useChat } from "@ai-sdk/react";
import { createFileRoute } from "@tanstack/react-router";
import { DefaultChatTransport } from "ai";
import { Camera, Paperclip, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logo from "@/assets/glow-logo.png";
import { CameraCapture } from "@/components/CameraCapture";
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

const quickPrompts = [
  "What do you notice about my skin?",
  "Which natural-care routine could I explore?",
  "What ingredient is this?",
  "How should I use this ingredient?",
];

function ChatPage() {
  const [input, setInput] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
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
    if ((!value && !image) || busy) return;
    setInput("");
    const attachedImage = image;
    setImage(null);
    if (attachedImage) {
      await sendMessage({
        text: value || "What can you tell me from this image?",
        files: [{ type: "file", mediaType: "image/jpeg", url: attachedImage }],
      });
    } else {
      await sendMessage({ text: value });
    }
  }

  function handleFilePicked(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setImage(reader.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <GlowShell>
      <SectionTitle
        eyebrow="AI beauty friend"
        title="Glow Bestie is listening 💬"
        subtitle="Natural, homemade and Ayurvedic guidance — wellness advice only, not a medical diagnosis."
      />

      {showCamera ? (
        <CameraCapture
          onCapture={(dataUrl) => {
            setImage(dataUrl);
            setShowCamera(false);
          }}
          onClose={() => setShowCamera(false)}
        />
      ) : null}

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
            const imageParts = message.parts.filter(
              (part): part is Extract<typeof part, { type: "file" }> =>
                part.type === "file" && part.mediaType?.startsWith("image/"),
            );
            const mine = message.role === "user";
            return (
              <div key={message.id} className={mine ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    mine
                      ? "max-w-[85%] space-y-2 rounded-3xl gradient-primary px-4 py-2.5 text-sm text-primary-foreground"
                      : "max-w-[90%] whitespace-pre-wrap text-sm leading-relaxed text-foreground"
                  }
                >
                  {imageParts.map((part, index) => (
                    <img
                      key={`${message.id}-img-${index}`}
                      src={part.url}
                      alt="Attached"
                      className="max-h-56 w-full rounded-2xl object-cover"
                    />
                  ))}
                  {text ? (mine ? text : <span className="whitespace-pre-wrap">{text}</span>) : null}
                </div>
              </div>
            );
          })}

          {status === "submitted" ? (
            <p className="animate-pulse text-sm text-muted-foreground">Thinking…</p>
          ) : null}
          {error ? (
            <p className="text-sm text-destructive">
              {error.message?.includes("429")
                ? "Glow Bestie is getting a lot of love right now — please wait a moment and try again."
                : error.message?.includes("402")
                  ? "Glow Bestie has run out of AI credits for now. Please try again later."
                  : "Something went wrong reaching Glow Bestie. Please try again in a moment."}
            </p>
          ) : null}
          <div ref={bottomRef} />
        </div>

        <div className="mx-auto mt-3 flex max-w-xl flex-wrap justify-center gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void submit(prompt)}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {prompt}
            </button>
          ))}
        </div>

        {image ? (
          <div className="relative mt-3 inline-flex w-fit">
            <img src={image} alt="Attached preview" className="h-20 w-20 rounded-2xl object-cover" />
            <button
              type="button"
              onClick={() => setImage(null)}
              aria-label="Remove attached image"
              className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-foreground text-background"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ) : null}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submit(input);
          }}
          className="mt-4 flex items-end gap-2 rounded-3xl border border-border bg-card/70 p-2"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFilePicked}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => setShowCamera(true)}
            aria-label="Ask with camera"
            title="Ask with Camera"
            className="grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Camera className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Upload image"
            title="Upload Image"
            className="grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Paperclip className="size-4" />
          </button>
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
            disabled={busy || (!input.trim() && !image)}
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
