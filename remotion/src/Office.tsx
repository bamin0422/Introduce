import { useReveal } from "./motion";
import { Pill, Shell, frameStyle } from "./ui";
import { C, FPS, TONE, type Tone } from "./theme";

const BOTS: { mono: string; name: string; job: string; at: number; tone: Tone; hot?: number }[] = [
  { mono: "개", name: "개발자", job: "이슈 해결, PR, 배포", at: 0.3, tone: "accent", hot: 1.9 },
  { mono: "테", name: "테스터", job: "검수 환경 E2E", at: 0.4, tone: "sage", hot: 3.3 },
  { mono: "보", name: "보안관", job: "의존성 취약점 점검", at: 0.5, tone: "base" },
  { mono: "집", name: "집배원", job: "메신저·메일·레드마인", at: 0.6, tone: "base" },
  { mono: "기", name: "기획자", job: "아이디어와 시제품", at: 0.7, tone: "base" },
  { mono: "사", name: "사서", job: "통합 보고, 주간보고", at: 0.8, tone: "sand", hot: 4.7 },
  { mono: "관", name: "관리인", job: "디스크·설정·자동화 점검", at: 0.9, tone: "base" },
  { mono: "구", name: "구직", job: "공고·지원 현황", at: 1.0, tone: "base" },
];

const MESSAGES: { who: string; text: string; at: number; me?: boolean }[] = [
  { who: "대인님", text: "배너 정렬 다시 맞춰 주세요", at: 0.9, me: true },
  { who: "개발자 만쥬", text: "워커에게 맡겼습니다", at: 1.9 },
  { who: "테스터 만쥬", text: "검수 통과했습니다", at: 3.3 },
  { who: "사서 만쥬", text: "통합 보고 올렸습니다", at: 4.7 },
];

function Message({ m }: { m: (typeof MESSAGES)[number] }) {
  const r = useReveal(m.at, 0.4);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: m.me ? "flex-end" : "flex-start", opacity: r, transform: `translateY(${(1 - r) * 12}px)` }}>
      <div style={{ fontSize: 15, color: C.sub, marginBottom: 4 }}>{m.who}</div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 600,
          padding: "10px 16px",
          borderRadius: 14,
          background: m.me ? C.accentBg : C.bg,
          color: m.me ? C.accent : C.ink,
        }}
      >
        {m.text}
      </div>
    </div>
  );
}

function Bot({ b, x, y }: { b: (typeof BOTS)[number]; x: number; y: number }) {
  const r = useReveal(b.at, 0.4);
  const hot = useReveal(b.hot ?? 999, 0.3);
  const t = TONE[b.tone];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 262,
        height: 78,
        boxSizing: "border-box",
        borderRadius: 16,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "0 14px",
        background: C.panel,
        border: `2px solid ${hot > 0.5 ? t.border : C.line}`,
        opacity: r,
        transform: `translateY(${(1 - r) * 10}px) scale(${1 + hot * 0.02})`,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          flex: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 800,
          background: hot > 0.5 ? t.bg : C.bg,
          color: hot > 0.5 ? t.fg : C.sub,
        }}
      >
        {b.mono}
      </div>
      <div>
        <div style={{ fontSize: 20, fontWeight: 800 }}>{b.name} 만쥬</div>
        <div style={{ fontSize: 14, color: C.sub, marginTop: 2 }}>{b.job}</div>
      </div>
    </div>
  );
}

function Status() {
  const r = useReveal(5.6, 0.5);
  return (
    <div style={{ position: "absolute", left: 700, top: 586, display: "flex", gap: 10, alignItems: "center", opacity: r }}>
      <span style={{ fontSize: 17, color: C.sub, fontWeight: 600 }}>항목</span>
      <Pill text="진행 중" tone="accent" />
      <Pill text="대기" />
      <Pill text="대인님 확인 필요" tone="sand" />
    </div>
  );
}

export function Office() {
  return (
    <Shell title="쿠리만쥬 오피스" tag="봇 8명 · 방 하나" duration={7.5 * FPS}>
      <div style={{ position: "absolute", left: 56, top: 128, ...frameStyle(600, 520) }}>
        <div style={{ padding: "16px 20px", borderBottom: `2px solid ${C.line}`, fontSize: 20, fontWeight: 800 }}>
          쿠리만쥬 오피스 <span style={{ fontSize: 15, color: C.sub, fontWeight: 600, marginLeft: 8 }}>그룹 방</span>
        </div>
        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
          {MESSAGES.map((m) => <Message key={m.who} m={m} />)}
        </div>
      </div>
      {BOTS.map((b, i) => (
        <Bot key={b.mono} b={b} x={700 + (i % 2) * 278} y={128 + Math.floor(i / 2) * 92} />
      ))}
      <Status />
    </Shell>
  );
}
