export type ThemeId =
  | "calm-lavender-night"
  | "soft-sunrise"
  | "ocean-mind"
  | "neutral-minimal";

export type ThemeDef = {
  id: ThemeId;
  name: string;
  background: string;
  text: string;
  subtext: string;
  buttonText: string;
  glow: string;
};

export const THEMES: ThemeDef[] = [
  {
    id: "calm-lavender-night",
    name: "Calm Lavender Night",
    background:
      "radial-gradient(circle at 20% 20%, rgba(168,85,247,0.28), transparent 38%), linear-gradient(135deg, #0b1220 0%, #1c1f4a 52%, #2b1f53 100%)",
    text: "text-white",
    subtext: "text-white/70",
    buttonText: "text-white",
    glow: "shadow-[0_0_34px_rgba(168,85,247,0.46)]",
  },
  {
    id: "soft-sunrise",
    name: "Soft Sunrise",
    background:
      "radial-gradient(circle at 18% 22%, rgba(251,146,60,0.25), transparent 40%), linear-gradient(135deg, #fff7ed 0%, #ffedd5 48%, #ffe4e6 100%)",
    text: "text-slate-900",
    subtext: "text-slate-600",
    buttonText: "text-slate-900",
    glow: "shadow-[0_0_26px_rgba(251,146,60,0.33)]",
  },
  {
    id: "ocean-mind",
    name: "Ocean Mind",
    background:
      "radial-gradient(circle at 82% 22%, rgba(20,184,166,0.25), transparent 42%), linear-gradient(135deg, #032a2b 0%, #0f766e 48%, #103b57 100%)",
    text: "text-white",
    subtext: "text-white/70",
    buttonText: "text-white",
    glow: "shadow-[0_0_32px_rgba(20,184,166,0.43)]",
  },
  {
    id: "neutral-minimal",
    name: "Neutral Minimal",
    background: "linear-gradient(135deg, #f8fafc 0%, #eef2f7 55%, #e2e8f0 100%)",
    text: "text-slate-900",
    subtext: "text-slate-600",
    buttonText: "text-slate-900",
    glow: "shadow-[0_0_20px_rgba(148,163,184,0.35)]",
  },
];
