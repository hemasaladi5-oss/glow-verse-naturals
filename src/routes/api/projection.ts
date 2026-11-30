import type { GatewayError } from "@lovable.dev/ai-gateway";
import { createFileRoute } from "@tanstack/react-router";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_BASE64_LENGTH = Math.ceil(MAX_IMAGE_BYTES / 3) * 4;
const MAX_REQUEST_BYTES = MAX_BASE64_LENGTH + 1024;
const GATEWAY_ERROR_CODES: readonly GatewayError["code"][] = [
  "configuration_error",
  "request_rejected",
  "authentication_error",
  "permission_denied",
  "payment_required",
  "rate_limited",
  "operation_failed",
  "network_error",
  "timeout",
  "cancelled",
  "invalid_response",
  "unknown",
];

function isGatewayError(error: unknown): error is GatewayError {
  return (
    error instanceof Error &&
    "code" in error &&
    GATEWAY_ERROR_CODES.some((code) => code === error.code)
  );
}

function hasValidImageSignature(mimeType: string, bytes: Uint8Array): boolean {
  if (mimeType === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    );
  }
  if (mimeType === "image/webp") {
    return (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  return false;
}

function jsonResponse(
  body: { error: string; message: string } | { image: string },
  status = 200,
) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export const Route = createFileRoute("/api/projection")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
          return jsonResponse(
            { error: "invalid_request", message: "Please send a valid photo to create a projection." },
            415,
          );
        }

        const reader = request.body?.getReader();
        if (!reader) {
          return jsonResponse(
            { error: "invalid_request", message: "The photo request was empty. Please upload it again." },
            400,
          );
        }

        const chunks: Uint8Array[] = [];
        let totalBytes = 0;
        let requestText = "";
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            totalBytes += value.byteLength;
            if (totalBytes > MAX_REQUEST_BYTES) {
              await reader.cancel().catch(() => undefined);
              return jsonResponse(
                { error: "image_too_large", message: "Choose a photo smaller than 10 MB for the projection." },
                413,
              );
            }
            chunks.push(value);
          }

          const bytes = new Uint8Array(totalBytes);
          let offset = 0;
          for (const chunk of chunks) {
            bytes.set(chunk, offset);
            offset += chunk.byteLength;
          }
          requestText = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
        } catch {
          return jsonResponse(
            { error: "invalid_request", message: "The photo request could not be read. Please upload it again." },
            400,
          );
        } finally {
          reader.releaseLock();
        }

        let body: unknown;
        try {
          body = JSON.parse(requestText) as unknown;
        } catch {
          return jsonResponse(
            { error: "invalid_request", message: "The photo request was invalid. Please upload it again." },
            400,
          );
        }

        if (typeof body !== "object" || body === null || !("image" in body)) {
          return jsonResponse(
            { error: "invalid_image", message: "Choose a photo in JPEG, PNG, or WebP format." },
            400,
          );
        }

        const imageDataUrl = body.image;
        if (typeof imageDataUrl !== "string") {
          return jsonResponse(
            { error: "invalid_image", message: "Choose a photo in JPEG, PNG, or WebP format." },
            400,
          );
        }

        const imageMatch = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/i.exec(
          imageDataUrl,
        );
        if (!imageMatch) {
          const suppliedType = /^data:(image\/[^;,]+);base64,/i.exec(imageDataUrl)?.[1];
          const isUnsupportedType =
            suppliedType !== undefined &&
            !["image/jpeg", "image/png", "image/webp"].includes(suppliedType.toLowerCase());
          return jsonResponse(
            {
              error: isUnsupportedType ? "unsupported_image_type" : "invalid_image",
              message: isUnsupportedType
                ? "This photo format cannot be edited. Choose a JPEG, PNG, or WebP photo."
                : "The selected photo could not be read. Upload it again and retry.",
            },
            isUnsupportedType ? 415 : 400,
          );
        }

        const mimeType = imageMatch[1]?.toLowerCase();
        const base64 = imageMatch[2];
        if (!mimeType || !base64 || base64.length % 4 !== 0) {
          return jsonResponse(
            { error: "invalid_image", message: "The selected photo could not be read. Upload it again and retry." },
            400,
          );
        }

        if (base64.length > MAX_BASE64_LENGTH) {
          return jsonResponse(
            { error: "image_too_large", message: "Choose a photo smaller than 10 MB for the projection." },
            413,
          );
        }

        const paddingBytes = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
        const decodedSize = (base64.length / 4) * 3 - paddingBytes;
        if (decodedSize > MAX_IMAGE_BYTES) {
          return jsonResponse(
            { error: "image_too_large", message: "Choose a photo smaller than 10 MB for the projection." },
            413,
          );
        }

        let imageBlob: Blob;
        try {
          const binary = atob(base64);
          const imageBytes = new Uint8Array(binary.length);
          for (let index = 0; index < binary.length; index += 1) {
            imageBytes[index] = binary.charCodeAt(index);
          }
          if (!hasValidImageSignature(mimeType, imageBytes)) {
            return jsonResponse(
              { error: "invalid_image", message: "The selected photo is not a valid image. Upload it again and retry." },
              400,
            );
          }
          imageBlob = new Blob([imageBytes], { type: mimeType });
        } catch {
          return jsonResponse(
            { error: "invalid_image", message: "The selected photo could not be read. Upload it again and retry." },
            400,
          );
        }

        try {
          const { editImage } = await import("@lovable.dev/ai-gateway");
          const result = await editImage({
            model: "openai/gpt-image-2.5-sunburst",
            image: imageBlob,
            prompt:
              "Edit the provided photograph directly; do not create a new person or a separate image. Preserve the exact same person's identity, face shape and proportions, eyes, eyebrows, nose, lips, age, original skin tone and complexion, hairstyle and hair colour, camera angle, expression, pose, lighting, clothing, and background. Do not whiten or lighten skin, reshape any feature, add makeup, smooth away natural pores, or create a plastic or artificial beauty-filter look. Make only subtle, plausible cosmetic-care changes to the visible skin: gently reduce the appearance of acne and blemishes, dark spots and post-acne marks; make skin tone look slightly more even without changing its natural complexion; and suggest a naturally refreshed, healthy-looking texture while retaining realistic pores. Keep the edit restrained and close to the original photo. This is an illustrative, non-guaranteed possible future appearance, not a medical result.",
            n: 1,
            size: "auto",
            quality: "medium",
            output_format: "jpeg",
          });

          const generatedImage = result.data?.[0];
          if (generatedImage?.b64_json) {
            const outputMimeType = `image/${result.output_format ?? "jpeg"}`;
            return jsonResponse(
              { image: `data:${outputMimeType};base64,${generatedImage.b64_json}` },
            );
          }

          if (generatedImage?.url) {
            try {
              const outputUrl = new URL(generatedImage.url);
              if (outputUrl.protocol === "https:") {
                return jsonResponse({ image: outputUrl.href });
              }
            } catch {
              // Ignore malformed provider URLs and return a clear service error below.
            }
          }

          console.error("Projection response did not contain usable image data", {
            model: "openai/gpt-image-2.5-sunburst",
          });
          return jsonResponse(
            {
              error: "invalid_image_response",
              message: "The image service returned no usable projection. Your original photo is unchanged; please retry.",
            },
            502,
          );
        } catch (error) {
          if (isGatewayError(error)) {
            console.error("Projection gateway request failed", {
              code: error.code,
              httpStatus: error.httpStatus,
              outcome: error.outcome,
              ids: error.ids,
            });

            let status = 502;
            let message =
              "We couldn't create your projection right now. Your original photo is unchanged; please retry.";
            switch (error.code) {
              case "payment_required":
                status = 402;
                message = "AI image credits are unavailable right now. Please try again later.";
                break;
              case "rate_limited":
                status = 429;
                message = "The image service is busy right now. Wait a little, then retry.";
                break;
              case "permission_denied":
                status = 403;
                message = "Image editing is unavailable for this workspace right now. Please try again later.";
                break;
              case "request_rejected":
                status = 400;
                message = "The image service could not process this photo. Try a JPEG, PNG, or WebP image.";
                break;
            }
            return jsonResponse({ error: error.code, message }, status);
          }

          console.error("Projection service failed unexpectedly", {
            errorName: error instanceof Error ? error.name : "UnknownError",
          });
          return jsonResponse(
            {
              error: "projection_failed",
              message: "We couldn't create your projection right now. Your original photo is unchanged; please retry.",
            },
            502,
          );
        }
      },
    },
  },
});