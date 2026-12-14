import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface FlowStep {
  label: string;
  /** 라벨 아래 작은 글씨. 대표 스킬 이름 같은 보조 정보 */
  sub?: string;
}

export interface FlowProps {
  steps: FlowStep[];
  /** 컴포지션 가로 폭. 컨테이너 폭과 같게 잡아 글자가 줄어들지 않게 한다 */
  width: number;
}

export const FLOW_FPS = 30;
const STEP_FRAMES = 36;
const HOLD_FRAMES = 60;
const PAD = 16;
const GAP = 28;
const MIN_CARD = 148;
const WIDE_CARD_H = 92;
const NARROW_CARD_H = 60;

export const flowDuration = (count: number) => count * STEP_FRAMES + HOLD_FRAMES;

/** 폭에 들어가는 만큼 한 줄에 놓고, 좁으면 세로로 쌓는다 */
export function flowLayout(width: number, count: number) {
  const fit = Math.floor((width - PAD * 2 + GAP) / (MIN_CARD + GAP));
  const cols = Math.max(1, Math.min(count, fit));
  const rows = Math.ceil(count / cols);
  const cardW = (width - PAD * 2 - (cols - 1) * GAP) / cols;
  const cardH = cols === 1 ? NARROW_CARD_H : WIDE_CARD_H;
  const height = PAD * 2 + rows * cardH + (rows - 1) * GAP;
  return { cols, rows, cardW, cardH, height };
}

/** 단계가 차례로 켜지고, 지나간 단계는 완료 색으로 남는 흐름 영상 */
export function FlowComposition({ steps, width }: FlowProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { cols, cardW, cardH } = flowLayout(width, steps.length);
  const current = Math.floor(frame / STEP_FRAMES);

  return (
    <AbsoluteFill style={{ background: "hsl(var(--card))", fontFamily: "inherit" }}>
      {steps.map((step, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const left = PAD + col * (cardW + GAP);
        const top = PAD + row * (cardH + GAP);
        const active = current === i;
        const done = current > i;
        const enter = interpolate(frame, [i * 3, i * 3 + 12], [0, 1], { extrapolateRight: "clamp" });
        const pop = active ? spring({ frame: frame - i * STEP_FRAMES, fps, config: { damping: 12 } }) : 1;
        const scale = active ? 0.96 + 0.04 * pop : 1;
        const arrowAfter = i < steps.length - 1;
        const rowEnd = col === cols - 1;
        return (
          <div key={`${step.label}-${i}`}>
            <div
              style={{
                position: "absolute",
                left,
                top,
                width: cardW,
                height: cardH,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 4,
                borderRadius: 16,
                padding: cols === 1 ? "0 16px 0 52px" : "10px 12px 10px 12px",
                background: active
                  ? "hsl(var(--primary))"
                  : done
                    ? "hsl(var(--secondary))"
                    : "hsl(var(--card))",
                color: active
                  ? "hsl(var(--primary-foreground))"
                  : done
                    ? "hsl(var(--secondary-foreground))"
                    : "hsl(var(--muted-foreground))",
                border: `2px solid ${active ? "hsl(var(--primary))" : done ? "hsl(var(--primary) / 0.35)" : "hsl(var(--border))"}`,
                opacity: enter,
                transform: `scale(${scale})`,
              }}
            >
              <span
                style={{
                  position: cols === 1 ? "absolute" : "static",
                  left: 14,
                  top: cols === 1 ? cardH / 2 - 13 : undefined,
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  fontSize: 13,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: active ? "hsl(var(--primary-foreground) / 0.25)" : "hsl(var(--muted))",
                  color: "inherit",
                  marginBottom: cols === 1 ? 0 : 2,
                }}
              >
                {done ? "✓" : i + 1}
              </span>
              <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3, wordBreak: "keep-all" }}>{step.label}</span>
              {step.sub && (
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", opacity: 0.85, overflowWrap: "anywhere" }}>
                  {step.sub}
                </span>
              )}
            </div>
            {arrowAfter && !rowEnd && (
              <div
                style={{
                  position: "absolute",
                  left: left + cardW,
                  width: GAP,
                  top: top + cardH / 2 - 10,
                  textAlign: "center",
                  fontSize: 16,
                  color: "hsl(var(--muted-foreground))",
                  opacity: enter,
                }}
              >
                →
              </div>
            )}
            {arrowAfter && cols === 1 && (
              <div
                style={{
                  position: "absolute",
                  left: PAD,
                  width: cardW,
                  top: top + cardH,
                  height: GAP,
                  lineHeight: `${GAP}px`,
                  textAlign: "center",
                  fontSize: 16,
                  color: "hsl(var(--muted-foreground))",
                  opacity: enter,
                }}
              >
                ↓
              </div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
