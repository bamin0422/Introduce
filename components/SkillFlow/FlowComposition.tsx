import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface FlowStep {
  label: string;
  /** 라벨 아래 작은 글씨. 대표 스킬 이름 같은 보조 정보 */
  sub?: string;
}

/** 스킬 성격에 따라 모션을 달리한다 */
export type FlowVariant = "step" | "code" | "review" | "deploy" | "report";

export interface FlowProps {
  steps: FlowStep[];
  variant: FlowVariant;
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
const FOOTER_H = 44;

const hasFooter = (variant: FlowVariant) => variant === "code" || variant === "deploy";

export const flowDuration = (count: number) => count * STEP_FRAMES + HOLD_FRAMES;

/** 폭에 들어가는 만큼 한 줄에 놓고, 좁으면 세로로 쌓는다 */
export function flowLayout(width: number, count: number, variant: FlowVariant = "step") {
  const fit = Math.floor((width - PAD * 2 + GAP) / (MIN_CARD + GAP));
  const cols = Math.max(1, Math.min(count, fit));
  const rows = Math.ceil(count / cols);
  const cardW = (width - PAD * 2 - (cols - 1) * GAP) / cols;
  const cardH = cols === 1 ? NARROW_CARD_H : WIDE_CARD_H;
  const grid = PAD * 2 + rows * cardH + (rows - 1) * GAP;
  const height = grid + (hasFooter(variant) ? FOOTER_H : 0);
  return { cols, rows, cardW, cardH, height, grid };
}

/** 단계가 차례로 켜지고, 지나간 단계는 완료 색으로 남는 흐름 영상 */
export function FlowComposition({ steps, width, variant }: FlowProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { cols, cardW, cardH, grid } = flowLayout(width, steps.length, variant);
  const current = Math.floor(frame / STEP_FRAMES);
  const progress = Math.min(1, frame / (steps.length * STEP_FRAMES));

  return (
    <AbsoluteFill style={{ background: "hsl(var(--card))", fontFamily: "inherit" }}>
      {steps.map((step, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const left = PAD + col * (cardW + GAP);
        const top = PAD + row * (cardH + GAP);
        const active = current === i;
        const done = current > i;
        const sinceActive = frame - i * STEP_FRAMES;
        const reached = sinceActive >= -4;
        const baseEnter = interpolate(frame, [i * 3, i * 3 + 12], [0, 1], { extrapolateRight: "clamp" });
        // 보고 계열은 단계에 닿을 때 문서가 아래에서 올라와 쌓인다
        const rise = spring({ frame: sinceActive + 4, fps, config: { damping: 14 } });
        const enter = variant === "report" ? (reached ? Math.min(1, rise) : 0) : baseEnter;
        const bounce = spring({ frame: sinceActive, fps, config: { damping: variant === "review" ? 7 : 12 } });
        const pop = active ? bounce : 1;
        const scale = active ? (variant === "review" ? 0.7 + 0.3 * pop : 0.96 + 0.04 * pop) : 1;
        const lift = variant === "report" ? (1 - Math.min(1, rise)) * 28 : 0;
        const radius =
          variant === "review" ? (i % 2 === 0 ? "18px 18px 18px 4px" : "18px 18px 4px 18px") : 16;
        const typed =
          variant === "code" && active
            ? step.label.slice(0, Math.max(1, Math.floor(interpolate(sinceActive, [0, 20], [0, step.label.length], { extrapolateRight: "clamp" }))))
            : step.label;
        const caret = variant === "code" && active && Math.floor(frame / 8) % 2 === 0 ? "▌" : "";
        const arrowAfter = i < steps.length - 1;
        const arrowOpacity = variant === "report" ? (current > i ? 1 : 0) : enter;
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
                borderRadius: radius,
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
                transform: `translateY(${lift}px) scale(${scale})`,
                transformOrigin: variant === "review" ? (i % 2 === 0 ? "bottom left" : "bottom right") : "center",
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
              <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3, wordBreak: "keep-all", fontFamily: variant === "code" ? "var(--font-mono), monospace" : undefined }}>
                {typed}
                {caret}
              </span>
              {step.sub && (
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", opacity: 0.85, overflowWrap: "anywhere" }}>
                  {step.sub}
                </span>
              )}
              {variant === "report" && reached && (
                <div style={{ position: "absolute", right: 12, bottom: 10, display: "flex", alignItems: "flex-end", gap: 3 }}>
                  {[10, 18, 13].map((h, k) => (
                    <div
                      key={k}
                      style={{
                        width: 5,
                        height: h * Math.min(1, Math.max(0, (sinceActive - k * 4) / 14)),
                        borderRadius: 2,
                        background: "currentColor",
                        opacity: 0.5,
                      }}
                    />
                  ))}
                </div>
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
                  opacity: arrowOpacity,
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
                  opacity: arrowOpacity,
                }}
              >
                ↓
              </div>
            )}
          </div>
        );
      })}
      {variant === "deploy" && (
        <div style={{ position: "absolute", left: PAD, right: PAD, top: grid + 8, height: 10, borderRadius: 5, background: "hsl(var(--muted))", overflow: "hidden" }}>
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              borderRadius: 5,
              backgroundImage:
                "repeating-linear-gradient(45deg, hsl(var(--primary)) 0 10px, hsl(var(--primary) / 0.7) 10px 20px)",
              backgroundPosition: `${frame * 1.5}px 0`,
            }}
          />
        </div>
      )}
      {variant === "code" && (
        <div style={{ position: "absolute", left: PAD, right: PAD, top: grid + 4, height: 24 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 11, height: 2, background: "hsl(var(--border))" }} />
          {steps.map((step, i) => {
            const x = steps.length === 1 ? 0 : (i / (steps.length - 1)) * (width - PAD * 2 - 12);
            const on = current >= i;
            return (
              <div
                key={step.label + i}
                style={{
                  position: "absolute",
                  left: x,
                  top: 6,
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  background: on ? "hsl(var(--primary))" : "hsl(var(--card))",
                  border: `2px solid ${on ? "hsl(var(--primary))" : "hsl(var(--border))"}`,
                  transform: current === i ? "scale(1.3)" : "scale(1)",
                }}
              />
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
}
