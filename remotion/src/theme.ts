export const W = 1280;
export const H = 720;
export const FPS = 30;

/** 채도를 낮춘 팔레트. 사이트 본문(밝은 회색 바탕, 흰 카드)과 어울리게 잡았다 */
export const C = {
  bg: "#eceef0",
  panel: "#f9fafb",
  ink: "#2b323c",
  sub: "#6d7681",
  line: "#d3d8de",
  accent: "#5d7ea6",
  accentBg: "#e3eaf3",
  sage: "#6c9783",
  sageBg: "#e2ede7",
  sand: "#a98f5c",
  sandBg: "#f1eadb",
  clay: "#a97874",
  clayBg: "#f0e1df",
} as const;

export type Tone = "base" | "accent" | "sage" | "sand" | "clay";

export const TONE: Record<Tone, { fg: string; bg: string; border: string }> = {
  base: { fg: C.ink, bg: C.panel, border: C.line },
  accent: { fg: C.accent, bg: C.accentBg, border: C.accent },
  sage: { fg: C.sage, bg: C.sageBg, border: C.sage },
  sand: { fg: C.sand, bg: C.sandBg, border: C.sand },
  clay: { fg: C.clay, bg: C.clayBg, border: C.clay },
};

export const FONT = '"Apple SD Gothic Neo", "Pretendard", "Noto Sans KR", system-ui, sans-serif';
