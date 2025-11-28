import React, { useEffect, useRef, useState } from "react";
import type { ClothingItem } from "../types/clothing";
import type { ControlsState } from "../types/controls";
import { toPng } from "html-to-image";

interface FittingCanvasProps {
  stream: MediaStream | null;
  selectedItem: ClothingItem | null;
  controls: ControlsState;
}

const FittingCanvas: React.FC<FittingCanvasProps> = ({
  stream,
  selectedItem,
  controls,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current
        .play()
        .catch((err) => console.error("Error playing stream:", err));
    }
  }, [stream]);

  const handleSave = async () => {
    if (!canvasRef.current) return;
    setIsSaving(true);
    try {
      const dataUrl = await toPng(canvasRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "smart-wardrobe-mirror.png";
      link.click();
    } catch (error) {
      console.error("Failed to export image", error);
      alert("Не удалось сохранить изображение");
    } finally {
      setIsSaving(false);
    }
  };

  const { scale, rotation, offsetX, offsetY, opacity } = controls;
  const clothingTransform = `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px) rotate(${rotation}deg) scale(${scale})`;

  return (
    <div className="w-full rounded-2xl bg-white shadow-md p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Примерочная</h2>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving || !stream}
          className={
            "rounded-full px-4 py-1.5 text-xs font-medium transition " +
            (isSaving || !stream
              ? "cursor-not-allowed border border-slate-200 text-slate-400 bg-slate-100"
              : "border border-slate-900 bg-slate-900 text-white hover:bg-black")
          }
        >
          {isSaving ? "Сохранение..." : "Скачать результат"}
        </button>
      </div>

      <div
        ref={canvasRef}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-200"
      >
        {stream ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            playsInline
            muted
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-slate-600">
            Камера не запущена
          </div>
        )}

        {selectedItem && (
          <img
            src={selectedItem.imageSrc}
            alt={selectedItem.title}
            style={{
              transform: clothingTransform,
              opacity,
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-2/3 max-w-[70%] object-contain transition-transform transition-opacity duration-150"
          />
        )}

        {!selectedItem && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-xs text-slate-600">
            Выберите вещь справа
          </div>
        )}
      </div>
    </div>
  );
};

export default FittingCanvas;
