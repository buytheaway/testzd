import React, { useEffect, useRef, useState } from "react";

interface CameraCaptureProps {
  onStreamReady?: (stream: MediaStream | null) => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onStreamReady }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const startStream = async () => {
    setError(null);
    setIsLoading(true);

    if (typeof navigator === "undefined" || !navigator.mediaDevices) {
      setError("Камера недоступна в этом окружении");
      setIsLoading(false);
      onStreamReady?.(null);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      onStreamReady?.(stream);
    } catch (err) {
      console.error(err);
      setError("Не удалось получить доступ к камере");
      onStreamReady?.(null);
    } finally {
      setIsLoading(false);
    }
  };

  const stopStream = () => {
    if (videoRef.current && videoRef.current.srcObject instanceof MediaStream) {
      videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    onStreamReady?.(null);
  };

  const handleRetry = () => {
    stopStream();
    startStream();
  };

  useEffect(() => {
    startStream();
    return () => {
      stopStream();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full rounded-2xl bg-white shadow-md p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Камера</h2>
        <button
          type="button"
          onClick={handleRetry}
          className="text-sm rounded-full border px-3 py-1 hover:bg-slate-50 transition"
        >
          Повторить
        </button>
      </div>

      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-200">
        {error ? (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-red-600">
            {error}
          </div>
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            playsInline
            muted
          />
        )}
        {isLoading && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 text-sm text-white">
            Включаем камеру...
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraCapture;
