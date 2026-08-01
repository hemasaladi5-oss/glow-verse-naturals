import { createFileRoute } from "@tanstack/react-router";
import { generateText } from "ai";

import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

const SCAN_PROMPT = `You analyse a selfie for VISIBLE COSMETIC skin concerns only (never a medical diagnosis).
Return ONLY valid JSON, no markdown fence, with this shape:
{
  "skinType": "Oily | Dry | Combination | Normal | Sensitive",
  "healthScore": 0-100,
  "summary": "2 friendly sentences",
  "concerns": [
    { "name": "one of: Pimples, Acne, Acne scars, Pigmentation, Dark circles, Oily skin, Dry skin, Combination skin, Redness, Large pores, Dull skin, Uneven skin tone, Tan, Dehydrated skin",
      "severity": "Mild | Moderate | Noticeable",
      "areas": ["Forehead"],
      "why": "short natural-care explanation" }
  ],
  "lifestyleFactors": ["Stress", "Dehydration", "Lack of sleep", "Diet"],
  "naturalFocus": ["Aloe Vera", "Turmeric"]
}
Include 2-5 concerns. If the image has no visible face, return {"error":"no_face"}.`;

export const Route = createFileRoute("/api/scan")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { image } = (await request.json()) as { image?: string };
        if (!image?.startsWith("data:image")) {
          return Response.json({ error: "invalid_image" }, { status: 400 });
        }

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) return Response.json({ error: "missing_key" }, { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);

        try {
          const result = await generateText({
            model: gateway("google/gemini-3.6-flash"),
            messages: [
              {
                role: "user",
                content: [
                  { type: "text", text: SCAN_PROMPT },
                  { type: "image", image: new URL(image) },
                ],
              },
            ],
          });

          const raw = result.text.trim().replace(/^```(?:json)?/i, "").replace(/```$/, "");
          return Response.json(JSON.parse(raw));
        } catch (error) {
          console.error("scan failed", error);
          return Response.json({ error: "analysis_failed" }, { status: 502 });
        }
      },
    },
  },
});