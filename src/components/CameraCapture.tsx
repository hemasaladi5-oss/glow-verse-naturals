import { Camera, RefreshCcw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type CameraCaptureProps = {
  onCapture: (dataUrl: string) => void;
  onClose: () => void;
};

/**
 * Modal camera capture component: requests permission, shows live preview,
 * lets the user capture / retake / confirm a JPEG frame, and always stops
 * the underlying media stream when closed or unmounted.
 */
export function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "denied" | "unavailable">("loading");

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  // Move focus into the dialog and restore it to the trigger on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus("unavailable");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
        }
        setStatus("ready");
      } catch (err) {
        if (cancelled) return;
        const name = err instanceof DOMException ? err.name : "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          setStatus("denied");
        } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
          setStatus("unavailable");
        } else {
          setStatus("unavailable");
        }
      }
    }

    void start();
    return () => {
      cancelled = true;
      stopStream();
    };
  }, [stopStream]);

  function handleCapture() {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setPhoto(canvas.toDataURL("image/jpeg", 0.9));
  }

  function handleRetake() {
    setPhoto(null);
  }

  function handleConfirm() {
    if (!photo) return;
    stopStream();
    onCapture(photo);
  }

  function handleClose() {
    stopStream();
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
      onKeyDown={(event) => {
        if (event.key === "Escape") handleClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="camera-dialog-title"
        tabIndex={-1}
        className="glow-card w-full max-w-md space-y-3 bg-card p-4"
      >
        <div className="flex items-center justify-between">
          <h2 id="camera-dialog-title" className="font-display text-lg">
            Ask with Camera
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close camera"
            className="focus-ring grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        <div aria-live="polite" className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted">
          {status === "denied" ? (
            <div className="grid h-full place-items-center p-4 text-center text-sm text-muted-foreground">
              Camera access was denied. Please allow camera permission in your browser settings and
              try again.
            </div>
          ) : status === "unavailable" ? (
            <div className="grid h-full place-items-center p-4 text-center text-sm text-muted-foreground">
              No camera could be found on this device. Try uploading an image instead.
            </div>
          ) : photo ? (
            <img src={photo} alt="Captured preview" className="h-full w-full object-cover" />
          ) : (
            <>
              <video ref={videoRef} muted playsInline className="h-full w-full object-cover" />
              {status === "loading" ? (
                <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
                  Starting camera…
                </div>
              ) : null}
            </>
          )}
        </div>

        <div className="flex items-center justify-center gap-3">
          {status === "ready" && !photo ? (
            <button
              type="button"
              onClick={handleCapture}
              className="focus-ring flex min-h-11 items-center gap-2 rounded-full gradient-primary px-4 py-2 text-sm text-primary-foreground"
            >
              <Camera className="size-4" /> Capture
            </button>
          ) : null}
          {photo ? (
            <>
              <button
                type="button"
                onClick={handleRetake}
                className="focus-ring flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted"
              >
                <RefreshCcw className="size-4" /> Retake
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="focus-ring min-h-11 rounded-full gradient-primary px-4 py-2 text-sm text-primary-foreground"
              >
                Use photo
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
