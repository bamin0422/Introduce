import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { useLoopFade, useReveal } from "./motion";
import { C, FONT, H, TONE, W, type Tone } from "./theme";

/** 모든 영상의 바탕: 상단 제목줄 + 본문 영역 + 앞뒤 페이드 */
export function Shell({
  title,
  tag,
  duration,
  children,
}: {
  title: string;
  tag?: string;
  duration: number;
  children: ReactNode;
}) {
  const fade = useLoopFade(duration);
  const head = useReveal(0, 0.5);
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: FONT, color: C.ink, opacity: fade, wordBreak: "keep-all" }}>
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 40,
          right: 56,
          display: "flex",
          alignItems: "center",
          gap: 16,
          opacity: head,
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>{title}</div>
        {tag && (
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: C.accent,
              background: C.accentBg,
              borderRadius: 999,
              padding: "5px 14px",
            }}
          >
            {tag}
          </div>
        )}
      </div>
      {children}
    </AbsoluteFill>
  );
}

export function Pill({ text, tone = "base", style }: { text: string; tone?: Tone; style?: CSSProperties }) {
  const t = TONE[tone];
  return (
    <div
      style={{
        display: "inline-block",
        whiteSpace: "nowrap",
        fontSize: 16,
        fontWeight: 600,
        color: t.fg,
        background: tone === "base" ? C.line : t.bg,
        borderRadius: 999,
        padding: "4px 12px",
        ...style,
      }}
    >
      {text}
    </div>
  );
}

/** 하단 자막. 시각이 지나면 다음 문장으로 바뀐다 */
export function Caption({ items }: { items: { at: number; text: string }[] }) {
  return (
    <div style={{ position: "absolute", left: 56, right: 56, bottom: 44, height: 44 }}>
      {items.map((c, i) => (
        <CaptionLine key={c.text} at={c.at} until={items[i + 1]?.at} text={c.text} />
      ))}
    </div>
  );
}

function CaptionLine({ at, until, text }: { at: number; until?: number; text: string }) {
  const inV = useReveal(at, 0.35);
  const outV = useReveal(until ?? 999, 0.25);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        fontSize: 26,
        fontWeight: 600,
        color: C.sub,
        opacity: inV * (1 - outV),
        transform: `translateY(${(1 - inV) * 8}px)`,
      }}
    >
      {text}
    </div>
  );
}

export const frameStyle = (w: number, h: number): CSSProperties => ({
  width: w,
  height: h,
  boxSizing: "border-box",
  borderRadius: 18,
  background: C.panel,
  border: `2px solid ${C.line}`,
});

export { W, H };
