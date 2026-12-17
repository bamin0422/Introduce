import { interpolate, useCurrentFrame } from "remotion";
import { useReveal } from "./motion";
import { Caption, Pill, Shell } from "./ui";
import { C, FPS, FONT, TONE, type Tone } from "./theme";

export interface NodeSpec {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  at: number;
  tone?: Tone;
  /** 노드 아래에 붙는 짧은 메모 */
  tags?: { text: string; at: number; tone?: Tone }[];
}

export interface EdgeSpec {
  from: string;
  to: string;
  at: number;
  label?: string;
  tone?: Tone;
  dur?: number;
}

export interface LaneLabel {
  text: string;
  x: number;
  y: number;
  at: number;
}

export interface FlowScene {
  title: string;
  tag?: string;
  seconds: number;
  nodes: NodeSpec[];
  edges: EdgeSpec[];
  lanes?: LaneLabel[];
  captions: { at: number; text: string }[];
  /** 마지막에 크게 보여 주는 전후 비교 */
  compare?: { at: number; x: number; y: number; before: [string, string]; after: [string, string] };
}

const NODE_W = 190;
const NODE_H = 88;
type Pt = [number, number];

const box = (n: NodeSpec) => ({ x: n.x, y: n.y, w: n.w ?? NODE_W, h: n.h ?? NODE_H });

/** 같은 줄에 놓인 두 노드를 오른쪽 가운데 → 왼쪽 가운데로 잇는다 */
function route(a: NodeSpec, b: NodeSpec): Pt[] {
  const A = box(a);
  const B = box(b);
  const y = A.y + A.h / 2;
  return [[A.x + A.w, y], [B.x, y]];
}

const lengthOf = (pts: Pt[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

function pointAt(pts: Pt[], p: number): Pt {
  let rest = lengthOf(pts) * p;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (rest <= seg || i === pts.length - 1) {
      const t = seg === 0 ? 0 : Math.min(1, rest / seg);
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
    }
    rest -= seg;
  }
  return pts[pts.length - 1];
}

function Node({ n }: { n: NodeSpec }) {
  const r = useReveal(n.at, 0.45);
  const { x, y, w, h } = box(n);
  const t = TONE[n.tone ?? "base"];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: r, transform: `translateY(${(1 - r) * 14}px)` }}>
      <div
        style={{
          height: h,
          boxSizing: "border-box",
          borderRadius: 16,
          background: t.bg,
          border: `2px solid ${t.border}`,
          padding: "0 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 800, color: n.tone && n.tone !== "base" ? t.fg : C.ink, lineHeight: 1.2 }}>{n.label}</div>
        {n.sub && <div style={{ fontSize: 16, color: C.sub, marginTop: 5, lineHeight: 1.25 }}>{n.sub}</div>}
      </div>
      {n.tags?.map((tag, i) => (
        <TagLine key={tag.text} text={tag.text} at={tag.at} tone={tag.tone} top={h + 10 + i * 34} />
      ))}
    </div>
  );
}

function TagLine({ text, at, tone, top }: { text: string; at: number; tone?: Tone; top: number }) {
  const r = useReveal(at, 0.4);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, opacity: r, textAlign: "center" }}>
      <Pill text={text} tone={tone ?? "base"} />
    </div>
  );
}

function Edge({ e, nodes }: { e: EdgeSpec; nodes: Map<string, NodeSpec> }) {
  const frame = useCurrentFrame();
  const a = nodes.get(e.from)!;
  const b = nodes.get(e.to)!;
  const pts = route(a, b);
  const dur = e.dur ?? 0.7;
  const p = interpolate(frame, [e.at * FPS, (e.at + dur) * FPS], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const color = TONE[e.tone ?? "accent"].border;
  const d = pts.map((q, i) => `${i === 0 ? "M" : "L"}${q[0]},${q[1]}`).join(" ");
  const last = pts[pts.length - 1];
  const prev = pts[pts.length - 2];
  const ang = (Math.atan2(last[1] - prev[1], last[0] - prev[0]) * 180) / Math.PI;
  const dot = pointAt(pts, p);
  const labelAt = pointAt(pts, 0.5);
  return (
    <>
      <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={1280} height={720}>
        <path d={d} fill="none" stroke={C.line} strokeWidth={3} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
        <path d={d} fill="none" stroke={color} strokeWidth={3} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} opacity={0.55} />
        {p >= 1 && <polygon points="-12,-7 0,0 -12,7" fill={color} transform={`translate(${last[0]},${last[1]}) rotate(${ang})`} />}
        {p > 0 && p < 1 && <circle cx={dot[0]} cy={dot[1]} r={8} fill={color} />}
      </svg>
      {e.label && <EdgeLabel text={e.label} at={e.at + dur * 0.5} x={labelAt[0]} y={labelAt[1]} />}
    </>
  );
}

function EdgeLabel({ text, at, x, y }: { text: string; at: number; x: number; y: number }) {
  const r = useReveal(at, 0.35);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - 40,
        transform: "translateX(-50%)",
        opacity: r,
        fontSize: 16,
        fontWeight: 600,
        color: C.sub,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
}

function Lane({ l }: { l: LaneLabel }) {
  const r = useReveal(l.at, 0.4);
  return (
    <div style={{ position: "absolute", left: l.x, top: l.y, opacity: r, fontSize: 19, fontWeight: 700, color: C.sub, letterSpacing: 0.2 }}>
      {l.text}
    </div>
  );
}

function Compare({ c }: { c: NonNullable<FlowScene["compare"]> }) {
  const r = useReveal(c.at, 0.5);
  const cell = (value: string, label: string, tone: Tone) => (
    <div
      style={{
        width: 250,
        borderRadius: 16,
        border: `2px solid ${TONE[tone].border}`,
        background: TONE[tone].bg,
        padding: "14px 0",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 40, fontWeight: 800, color: tone === "base" ? C.ink : TONE[tone].fg }}>{value}</div>
      <div style={{ fontSize: 17, color: C.sub, marginTop: 2 }}>{label}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: c.x, top: c.y, display: "flex", alignItems: "center", gap: 18, opacity: r, transform: `translateY(${(1 - r) * 12}px)` }}>
      {cell(c.before[0], c.before[1], "base")}
      <div style={{ fontSize: 30, color: C.sub }}>→</div>
      {cell(c.after[0], c.after[1], "sage")}
    </div>
  );
}

export function FlowVideo({ scene }: { scene: FlowScene }) {
  const nodes = new Map(scene.nodes.map((n) => [n.id, n]));
  return (
    <Shell title={scene.title} tag={scene.tag} duration={scene.seconds * FPS}>
      {scene.lanes?.map((l) => <Lane key={l.text} l={l} />)}
      {scene.edges.map((e) => <Edge key={`${e.from}-${e.to}`} e={e} nodes={nodes} />)}
      {scene.nodes.map((n) => <Node key={n.id} n={n} />)}
      {scene.compare && <Compare c={scene.compare} />}
      <Caption items={scene.captions} />
    </Shell>
  );
}
