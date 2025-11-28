import React from "react";
import CameraCapture from "../components/CameraCapture";
import ClothesCatalog from "../components/ClothesCatalog";
import ControlsPanel from "../components/ControlsPanel";
import FittingCanvas from "../components/FittingCanvas";
import type { ClothingItem } from "../types/clothing";
import type { ControlsState } from "../types/controls";
import { defaultControlsState } from "../types/controls";

const FittingRoomPage: React.FC = () => {
  const [stream, setStream] = React.useState<MediaStream | null>(null);
  const [selectedItem, setSelectedItem] = React.useState<ClothingItem | null>(null);
  const [controls, setControls] = React.useState<ControlsState>(defaultControlsState);

  const handleControlsChange = (patch: Partial<ControlsState>) => {
    setControls((prev) => ({
      ...prev,
      ...patch,
    }));
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Smart Wardrobe Mirror
            </h1>
            <p className="text-xs text-slate-500">
              Виртуальная примерочная с камерой и примеркой одежды.
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-6 lg:py-10">
        <div className="grid gap-6 lg:grid-cols-[2fr,1.2fr]">
          <div className="flex flex-col gap-4">
            <CameraCapture onStreamReady={setStream} />
            <FittingCanvas
              stream={stream}
              selectedItem={selectedItem}
              controls={controls}
            />
          </div>

          <div className="flex flex-col gap-4">
            <ClothesCatalog
              selectedItemId={selectedItem?.id ?? null}
              onSelectItem={setSelectedItem}
            />
            <ControlsPanel controls={controls} onChange={handleControlsChange} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default FittingRoomPage;
