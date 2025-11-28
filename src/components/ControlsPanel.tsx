import React from "react";
import type { ControlsState } from "../types/controls";
import { defaultControlsState } from "../types/controls";

interface ControlsPanelProps {
  controls: ControlsState;
  onChange: (patch: Partial<ControlsState>) => void;
}

const ControlsPanel: React.FC<ControlsPanelProps> = ({ controls, onChange }) => {
  const update = (patch: Partial<ControlsState>) => {
    onChange(patch);
  };

  const handleReset = () => onChange(defaultControlsState);
  const handleCenter = () => onChange({ offsetX: 0, offsetY: 0 });

  return (
    <div className="w-full rounded-2xl bg-white shadow-md p-4 flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Настройки</h2>

      <div className="flex flex-col gap-3 text-xs">
        <div className="flex flex-col gap-1">
          <label className="flex justify-between">
            <span>Размер</span>
            <span>{controls.scale.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.05"
            value={controls.scale}
            onChange={(e) => update({ scale: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="flex justify-between">
            <span>Поворот</span>
            <span>{controls.rotation.toFixed(0)}</span>
          </label>
          <input
            type="range"
            min="-20"
            max="20"
            step="1"
            value={controls.rotation}
            onChange={(e) => update({ rotation: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="flex justify-between">
            <span>Смещение X</span>
            <span>{controls.offsetX.toFixed(0)}</span>
          </label>
          <input
            type="range"
            min="-200"
            max="200"
            step="1"
            value={controls.offsetX}
            onChange={(e) => update({ offsetX: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="flex justify-between">
            <span>Смещение Y</span>
            <span>{controls.offsetY.toFixed(0)}</span>
          </label>
          <input
            type="range"
            min="-200"
            max="200"
            step="1"
            value={controls.offsetY}
            onChange={(e) => update({ offsetY: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="flex justify-between">
            <span>Прозрачность</span>
            <span>{controls.opacity.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.2"
            max="1"
            step="0.05"
            value={controls.opacity}
            onChange={(e) => update({ opacity: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>
      </div>

      <div className="mt-2 flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-slate-300 px-4 py-1.5 hover:bg-slate-50 transition"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleCenter}
          className="rounded-full border border-slate-900 bg-slate-900 px-4 py-1.5 text-white hover:bg-black transition"
        >
          Center
        </button>
      </div>
    </div>
  );
};

export default ControlsPanel;
