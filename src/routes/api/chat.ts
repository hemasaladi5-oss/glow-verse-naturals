import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

import { createLovableAiGatewayProvider, GLOW_SYSTEM_PROMPT } from "@/lib/ai-gateway.server";

const VISION_SYSTEM_ADDENDUM = `

You can also receive photos from the user (a face/skin photo or a photo of an ingredient).

When analysing a skin photo:
- Only offer educational, cosmetic observations — never diagnose a disease or medical condition from an image.
- Use hedged, careful wording such as "what I can see is…", "possible contributing factors could include…", and "natural-care options you could explore…".
- If the concern looks persistent, painful, rapidly worsening, or otherwise unusual, clearly recommend seeing a qualified dermatologist.

When the user photographs an ingredient, or asks "what ingredient is this?", respond using this structure:
1. Possible identification
2. Common / local name
3. Uses
4. Traditional Ayurvedic context
5. How it is commonly prepared
6. Skincare applications
7. Safety information
8. Confidence level (low / medium / high)

Never present an uncertain identification as certain. If you cannot confidently identify the ingredient from the image, respond only with: "I can't confidently identify this ingredient. Please upload a clearer image." and stop there rather than guessing.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as { messages?: unknown };
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);

        try {
          const result = streamText({
            model: gateway("google/gemini-3.6-flash"),
            system: GLOW_SYSTEM_PROMPT + VISION_SYSTEM_ADDENDUM,
            messages: await convertToModelMessages(messages as UIMessage[]),
            onError: () => undefined,
          });

          return result.toUIMessageStreamResponse({
            originalMessages: messages as UIMessage[],
            onError: (err) => {
              const status = extractStatus(err);
              if (status === 429) {
                return "Glow Bestie is getting a lot of love right now (rate limited). Please wait a moment and try again.";
              }
              if (status === 402) {
                return "Glow Bestie has run out of AI credits for now. Please try again later.";
              }
              return "Something went wrong reaching Glow Bestie. Please try again in a moment.";
            },
          });
        } catch (err) {
          const status = extractStatus(err);
          if (status === 429) {
            return new Response("Rate limited. Please try again shortly.", { status: 429 });
          }
          if (status === 402) {
            return new Response("AI credits exhausted. Please try again later.", { status: 402 });
          }
          return new Response("Something went wrong reaching Glow Bestie.", { status: 500 });
        }
      },
    },
  },
});

function extractStatus(err: unknown): number | undefined {
  if (err && typeof err === "object") {
    const candidate = err as { status?: number; statusCode?: number; response?: { status?: number } };
    return candidate.status ?? candidate.statusCode ?? candidate.response?.status;
  }
  return undefined;
}
