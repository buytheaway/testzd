export interface ControlsState {
  scale: number;
  rotation: number;
  offsetX: number;
  offsetY: number;
  opacity: number;
}

export const defaultControlsState: ControlsState = {
  scale: 1,
  rotation: 0,
  offsetX: 0,
  offsetY: 0,
  opacity: 1,
};
