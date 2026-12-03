export interface Palette {
  id: string;
  name: { en: string; zh: string };
  c1: string;
  c2: string;
}

/** One shared two-colour theme for every loader. The first preset is the default. */
export const PRESETS: Palette[] = [
  { id: "blue-orange", name: { en: "Blue / Orange", zh: "蓝 · 橙" }, c1: "#2979FF", c2: "#FF9100" },
  { id: "teal-coral", name: { en: "Teal / Coral", zh: "青 · 珊瑚" }, c1: "#00BFA5", c2: "#FF6E40" },
  { id: "violet-gold", name: { en: "Violet / Gold", zh: "紫 · 金" }, c1: "#7C4DFF", c2: "#FFC400" },
  { id: "rose-cyan", name: { en: "Rose / Cyan", zh: "玫红 · 青" }, c1: "#F50057", c2: "#00E5FF" },
  { id: "green-pink", name: { en: "Green / Pink", zh: "绿 · 粉" }, c1: "#00C853", c2: "#FF4081" },
];

export const DEFAULT_PRESET = PRESETS[0];

export const SPEED_MIN = 0.5;
export const SPEED_MAX = 2.5;
export const SIZE_MIN = 48;
export const SIZE_MAX = 240;
export const SIZE_DEFAULT = 160;

export const HEX_RE = /^#[0-9a-fA-F]{6}$/;
