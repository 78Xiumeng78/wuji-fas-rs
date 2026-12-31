export type ConfigOptions = {
  keep_std: boolean;
  language: "en" | "zh";
};

export type PowerSettings = {
  margin_fps: number;
  core_temp_thresh: number | "disabled";
};

export type UpdatePowerModeFn = (
  mode: keyof PowerModes,
  setting: keyof PowerSettings,
  value: number | number[] | "disabled",
) => void;

// 无极调度改动版：只有一套配置（[performance]），四模式已删
export type PowerModes = {
  performance: PowerSettings;
};

export type FpsValue = number | number[];

export type GameList = {
  [packageName: string]: FpsValue;
};
