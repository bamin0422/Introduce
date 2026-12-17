import type { FlowScene } from "./flow";

const X5 = [56, 300, 544, 788, 1032];
const X4 = [56, 372, 688, 1004];
const W4 = 220;

export const requestScene: FlowScene = {
  title: "요청이 보고가 되기까지",
  tag: "요청 → 담당 봇 → 워커 → 검토 → 보고",
  seconds: 10,
  nodes: [
    { id: "ask", label: "요청", sub: "대인님이 그룹 방에 한 번 말함", x: X5[0], y: 210, at: 0.6 },
    {
      id: "bot", label: "담당 봇", sub: "운영 수첩 표로 하나만 고름", x: X5[1], y: 210, at: 1.9, tone: "accent",
      tags: [{ text: "나머지는 NO_REPLY", at: 2.4 }],
    },
    {
      id: "worker", label: "워커", sub: "별도 작업 공간에서 작업", x: X5[2], y: 210, at: 3.4, tone: "accent",
      tags: [{ text: "model·effort 지정", at: 3.8 }, { text: "haiku · sonnet · opus", at: 4.2 }],
    },
    {
      id: "test", label: "검토", sub: "테스터 봇이 검수 환경에서 E2E", x: X5[3], y: 210, at: 5.2, tone: "sage",
      tags: [{ text: "통과하면 Tested", at: 5.6, tone: "sage" }, { text: "실패하면 증거와 함께 반려", at: 6.0, tone: "clay" }],
    },
    {
      id: "report", label: "보고", sub: "항목에 PR 링크와 결과", x: X5[4], y: 210, at: 7.0, tone: "sage",
      tags: [{ text: "판단은 Needs you로", at: 7.4, tone: "sand" }],
    },
  ],
  edges: [
    { from: "ask", to: "bot", at: 1.2 },
    { from: "bot", to: "worker", at: 2.7 },
    { from: "worker", to: "test", at: 4.5 },
    { from: "test", to: "report", at: 6.3 },
  ],
  captions: [
    { at: 0.3, text: "요청 한 번에 담당 봇 하나가 받습니다" },
    { at: 3.2, text: "무거운 일은 워커가 하고, 봇은 지휘와 보고를 맡습니다" },
    { at: 5.2, text: "개발이 끝나면 테스터가 검수 환경에서 다시 확인합니다" },
    { at: 7.4, text: "업무 하나는 항목 하나로 남습니다" },
  ],
};

export const sentryScene: FlowScene = {
  title: "Sentry 오류 처리",
  tag: "주간 메일 · 자동 분석",
  seconds: 12,
  lanes: [
    { text: "매주 목 09:00 · 주간 메일", x: 56, y: 140, at: 0.3 },
    { text: "매주 목 10:00 · 이슈 분석과 수정", x: 56, y: 340, at: 4.2 },
  ],
  nodes: [
    { id: "t1", label: "목 09:00", sub: "launchd가 실행", x: X4[0], y: 182, w: W4, at: 0.5 },
    { id: "s1", label: "Sentry 수집", sub: "3개 앱, 최근 7일", x: X4[1], y: 182, w: W4, at: 1.4, tone: "accent" },
    { id: "g1", label: "등급 매기기", sub: "P0 ~ P3", x: X4[2], y: 182, w: W4, at: 2.3, tone: "accent" },
    { id: "m1", label: "메일 발송", sub: "프론트 파트 4명", x: X4[3], y: 182, w: W4, at: 3.2, tone: "sage" },
    { id: "a", label: "알림 · 분석", sub: "이슈별로 코드와 대조", x: X5[0], y: 382, at: 4.6, tone: "accent" },
    {
      id: "b", label: "저위험인가?", sub: "프론트 런타임 가드", x: X5[1], y: 382, at: 6.0, tone: "accent",
      tags: [{ text: "아니면 분석과 Jira까지", at: 6.6 }],
    },
    { id: "c", label: "수정", sub: "워커가 고침", x: X5[2], y: 382, at: 7.5, tone: "accent" },
    {
      id: "d", label: "대인님 승인", sub: "커밋·푸시·PR 직전", x: X5[3], y: 382, at: 8.8, tone: "sand",
    },
    { id: "e", label: "PR", sub: "결과를 항목에 남김", x: X5[4], y: 382, at: 10.1, tone: "sage" },
  ],
  edges: [
    { from: "t1", to: "s1", at: 1.0 },
    { from: "s1", to: "g1", at: 1.9 },
    { from: "g1", to: "m1", at: 2.8 },
    { from: "a", to: "b", at: 5.4 },
    { from: "b", to: "c", at: 6.9, label: "예" },
    { from: "c", to: "d", at: 8.2 },
    { from: "d", to: "e", at: 9.5 },
  ],
  captions: [
    { at: 0.3, text: "최근 7일 에러를 앱별로 묶어 등급을 매겨 메일로 보냅니다" },
    { at: 4.4, text: "원인이 확실하고 위험이 낮은 것만 고칩니다" },
    { at: 8.4, text: "커밋·푸시·PR 직전에는 대인님 승인을 받습니다" },
  ],
};

export const cveScene: FlowScene = {
  title: "CVE 처리",
  tag: "감시 메일 · 매일 점검",
  seconds: 12,
  lanes: [
    { text: "매일 09시 이후 · 집배원 봇의 CVE 감시 메일", x: 56, y: 140, at: 0.3 },
    { text: "매일 10:00 · 보안관 봇의 점검과 조치", x: 56, y: 340, at: 4.2 },
  ],
  nodes: [
    { id: "w", label: "감시 실행", sub: "30분마다 확인", x: X4[0], y: 182, w: W4, at: 0.5 },
    { id: "f", label: "취약점 추림", sub: "CVSS 7.0 이상", x: X4[1], y: 182, w: W4, at: 1.4, tone: "accent" },
    { id: "s", label: "요약 · 사용 판정", sub: "한국어 요약, 실제 사용 여부", x: X4[2], y: 182, w: W4, at: 2.3, tone: "accent" },
    {
      id: "m", label: "메일 발송", sub: "하루 한 번", x: X4[3], y: 182, w: W4, at: 3.2, tone: "sage",
      tags: [{ text: "같은 날 중복 발송 없음", at: 3.7 }],
    },
    { id: "a", label: "pnpm audit", sub: "develop lockfile 기준", x: X5[0], y: 382, at: 4.6, tone: "accent" },
    {
      id: "b", label: "전날과 비교", sub: "새 critical·high만", x: X5[1], y: 382, at: 5.5, tone: "accent",
      tags: [{ text: "없으면 한 줄 보고", at: 6.1 }],
    },
    { id: "p", label: "계획 보고", sub: "해결 전에 대인님께 보임", x: X5[2], y: 382, at: 6.9, tone: "sand" },
    {
      id: "w2", label: "워커가 수정", sub: "의존성 버전 갱신", x: X5[3], y: 382, at: 8.4, tone: "accent",
      tags: [{ text: "분석은 opus", at: 8.9 }],
    },
    { id: "pr", label: "PR", sub: "결과를 채팅에 보고", x: X5[4], y: 382, at: 10.0, tone: "sage" },
  ],
  edges: [
    { from: "w", to: "f", at: 1.0 },
    { from: "f", to: "s", at: 1.9 },
    { from: "s", to: "m", at: 2.8 },
    { from: "a", to: "b", at: 5.0 },
    { from: "b", to: "p", at: 6.3, label: "있으면" },
    { from: "p", to: "w2", at: 7.8 },
    { from: "w2", to: "pr", at: 9.4 },
  ],
  captions: [
    { at: 0.3, text: "위험도 높은 취약점을 한국어로 요약해 메일로 보냅니다" },
    { at: 4.4, text: "어제와 달라진 critical·high만 골라 보고합니다" },
    { at: 7.2, text: "수정에 들어가기 전에 계획을 대인님께 보입니다" },
  ],
};

export const reviewScene: FlowScene = {
  title: "AI 코드리뷰",
  tag: "PR 리뷰 서버",
  seconds: 10,
  nodes: [
    { id: "pr", label: "PR 생성", sub: "Bitbucket", x: X5[0], y: 150, at: 0.5 },
    { id: "hook", label: "웹훅 서버", sub: "NestJS가 이벤트 수신", x: X5[1], y: 150, at: 1.3, tone: "accent" },
    {
      id: "ai", label: "Claude Code 리뷰", sub: "컨벤션 문서·과거 리뷰", x: X5[2], y: 150, at: 2.2, tone: "accent",
      tags: [{ text: "두 번 실패하면 Ollama", at: 2.8 }],
    },
    {
      id: "score", label: "영향도 점수", sub: "7개 축, 100점 만점", x: X5[3], y: 150, at: 3.4, tone: "accent",
      tags: [{ text: "70점 이상은 NEEDS_WORK", at: 4.0, tone: "sand" }],
    },
    {
      id: "out", label: "인라인 댓글", sub: "요약과 P1~P3 지적", x: X5[4], y: 150, at: 4.8, tone: "sage",
      tags: [{ text: "사람 리뷰어는 따로 지정", at: 5.3 }],
    },
  ],
  edges: [
    { from: "pr", to: "hook", at: 0.9 },
    { from: "hook", to: "ai", at: 1.7 },
    { from: "ai", to: "score", at: 2.9 },
    { from: "score", to: "out", at: 4.3 },
  ],
  compare: { at: 6.2, x: 370, y: 380, before: ["4~8시간", "사람 리뷰 대기"], after: ["1~2분", "AI 리뷰 응답"] },
  captions: [
    { at: 0.3, text: "PR이 열리면 서버가 바로 리뷰합니다" },
    { at: 4.0, text: "위험한 PR은 단독으로 머지되지 않게 막습니다" },
    { at: 6.2, text: "반복되던 컨벤션 지적은 자동 리뷰가 먼저 맡습니다" },
  ],
};
