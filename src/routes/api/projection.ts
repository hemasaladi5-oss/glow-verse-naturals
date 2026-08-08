import { createFileRoute } from "@tanstack/react-router";

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/images/generations";

export const Route = createFileRoute("/api/projection")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { image, routine } = (await request.json()) as {
          image?: string;
          routine?: string;
        };
        if (!image?.startsWith("data:image")) {
          return Response.json({ error: "invalid_image" }, { status: 400 });
        }

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) {
          return Response.json({ error: "missing_key" }, { status: 500 });
        }

        try {
          const prompt = `Illustrative, non-guaranteed cosmetic wellness projection. Keep the same person, pose and background. Subtly and gently suggest what visibly calmer, more hydrated, more even-toned skin could look like after a few weeks of consistent gentle natural skincare (${routine ?? "a natural skincare routine"}). Do not add makeup, do not change identity, do not exaggerate — keep it realistic and modest.`;

          const response = await fetch(GATEWAY_URL, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Lovable-API-Key": key,
            },
            body: JSON.stringify({
              model: "google/gemini-3.1-flash-image",
              stream: false,
              messages: [
                {
                  role: "user",
                  content: [
                    { type: "text", text: prompt },
                    { type: "image_url", image_url: { url: image } },
                  ],
                },
              ],
              modalities: ["image", "text"],
            }),
          });

          if (!response.ok) {
            console.error("projection gateway error", response.status, await response.text());
            return Response.json({ error: "projection_failed" }, { status: 502 });
          }

          const data = (await response.json()) as {
            choices?: { message?: { images?: { image_url?: { url?: string } }[] } }[];
          };

          const dataUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
          if (!dataUrl) {
            return Response.json({ error: "no_image_returned" }, { status: 502 });
          }

          return Response.json({ image: dataUrl });
        } catch (error) {
          console.error("projection failed", error);
          return Response.json({ error: "projection_failed" }, { status: 502 });
        }
      },
    },
  },
});
