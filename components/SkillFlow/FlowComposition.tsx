import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface FlowStage {
  title: string;
  skill: string;
}

export interface FlowProps {
  stages: FlowStage[];
  /** 강조할 단계의 번호. 없으면 전체가 차례로 켜지기만 한다 */
  highlight: number | null;
}

export const FLOW_WIDTH = 960;
export const FLOW_HEIGHT = 240;
export const FLOW_FPS = 30;
const STAGE_FRAMES = 30;
const HOLD_FRAMES = 60;
export const flowDuration = (count: number) => count * STAGE_FRAMES + HOLD_FRAMES;

const CARD_W = 128;
const CARD_H = 92;
const TOP = 76;

/** 이슈 접수에서 보고까지 단계가 차례로 켜지고 점이 선을 따라 흐르는 영상 */
export function FlowComposition({ stages, highlight }: FlowProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const count = stages.length;
  const gap = (FLOW_WIDTH - 48 - CARD_W * count) / (count - 1);
  const xOf = (i: number) => 24 + i * (CARD_W + gap);
  const lineY = TOP + CARD_H / 2;
  const travel = interpolate(frame, [0, count * STAGE_FRAMES], [xOf(0) + CARD_W / 2, xOf(count - 1) + CARD_W / 2], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "hsl(var(--card))", fontFamily: "inherit" }}>
      <div
        style={{
          position: "absolute",
          left: xOf(0) + CARD_W / 2,
          width: travel - (xOf(0) + CARD_W / 2),
          top: lineY - 1.5,
          height: 3,
          background: "hsl(var(--primary))",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: xOf(0) + CARD_W / 2,
          right: FLOW_WIDTH - (xOf(count - 1) + CARD_W / 2),
          top: lineY - 1,
          height: 2,
          background: "hsl(var(--border))",
          zIndex: 0,
        }}
      />
      {stages.map((stage, i) => {
        const enter = spring({ frame: frame - i * STAGE_FRAMES, fps, config: { damping: 16 } });
        const isFocus = highlight === i;
        const dimmed = highlight !== null && !isFocus;
        const pulse = isFocus ? 1 + 0.03 * Math.sin(frame / 6) : 1;
        return (
          <div
            key={stage.title}
            style={{
              position: "absolute",
              left: xOf(i),
              top: TOP,
              width: CARD_W,
              height: CARD_H,
              boxSizing: "border-box",
              borderRadius: 16,
              padding: "14px 10px",
              textAlign: "center",
              background: isFocus ? "hsl(var(--primary))" : "hsl(var(--card))",
              color: isFocus ? "hsl(var(--primary-foreground))" : "hsl(var(--foreground))",
              border: `2px solid ${isFocus ? "hsl(var(--primary))" : "hsl(var(--border))"}`,
              opacity: interpolate(enter, [0, 1], [0, dimmed ? 0.5 : 1]),
              transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${pulse})`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700 }}>{stage.title}</div>
            <div style={{ marginTop: 8, fontSize: 13, fontFamily: "var(--font-mono), monospace", opacity: 0.85 }}>
              {stage.skill}
            </div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: travel - 7,
          top: lineY - 7,
          width: 14,
          height: 14,
          borderRadius: 7,
          background: "hsl(var(--primary))",
          boxShadow: "0 0 0 6px hsl(var(--primary) / 0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 24,
          top: 20,
          fontSize: 16,
          color: "hsl(var(--muted-foreground))",
        }}
      >
        이슈 등록에서 보고까지, 스킬이 이어지는 순서
      </div>
    </AbsoluteFill>
  );
}
