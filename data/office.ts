import type { FlowStep, FlowVariant } from "@web/components/SkillFlow/FlowComposition";

/** 쿠리만쥬 오피스 페이지 본문. 사실 원천은 지식책(2026-12-10)과 이력서 v35다. */

export interface Flow {
  label: string;
  variant: FlowVariant;
  steps: FlowStep[];
}

export const persona = "추정하지 않고 재현과 실측으로 원인을 확정한 뒤, 고친 방식을 팀이 다시 쓰는 도구로 남기는 프론트엔드 개발자";

export const methodFlow: Flow = {
  label: "문제에서 재발 방지 도구까지 이슈를 처리하는 다섯 단계 애니메이션",
  variant: "step",
  steps: [
    { label: "문제", sub: "증상을 그대로 적는다" },
    { label: "재현과 실측", sub: "추정 대신 직접 깨뜨려 본다" },
    { label: "원인 확정", sub: "겹친 원인을 하나씩 분리" },
    { label: "해결", sub: "원인에 맞는 크기로 고친다" },
    { label: "재발 방지 도구화", sub: "팀이 다시 쓰게 남긴다", },
  ],
};

export const methodIntro = [
  "저는 이슈를 받으면 먼저 증상을 그대로 적고, 추정하기 전에 같은 증상을 직접 만들어 봅니다. 재현이 되지 않으면 실제 환경의 로그를 남기고, 재현이 되면 변수를 하나씩 바꿔 가며 원인을 확정합니다. 그다음에 고치고, 같은 문제가 다시 오지 않도록 고친 방식을 절차나 도구로 남깁니다.",
  "토큰이 만료되면 흰 화면이 남던 문제는 개발 환경에서만 동작하는 디버깅 도구를 만들어 만료 상황을 재현했고, 모듈별 시나리오를 모두 확인한 뒤에 도구를 제거했습니다. 장애는 세션 응답과 청크 요청을 일부러 깨뜨려 보고 운영 로그와 비교해 원인을 분리했습니다. 정상 화면이 오류 화면으로 바뀌던 문제는 판정 조건을 다듬는 대신 판정이 깨지는 경로가 세 가지라는 사실을 확인하고 자동 이동 자체를 없앴습니다. 세 번 리오픈된 태그 패널 결함은 원인이 세 겹이라는 것을 한 겹씩 확인한 끝에 확정했습니다.",
];

export interface Axis {
  title: string;
  claim: string;
  facts: string[];
}

export const axes: Axis[] = [
  {
    title: "실측으로 끝까지 판다",
    claim: "추정으로 고치지 않고 재현과 측정으로 원인을 확정합니다.",
    facts: [
      "140개사에 영향을 준 장애의 원인을 재현과 운영 로그 비교로 분리",
      "한 해 보안 이슈 259건을 소스와 대조하고 운영 로그 4xx 43,083건을 전수 분류",
      "렌더 가드의 판정을 더 다듬는 대신 오류 화면으로 자동 이동하는 경로를 제거",
      "세 번 리오픈된 태그 패널 결함의 원인을 끝까지 추적해 확정",
    ],
  },
  {
    title: "한 번 고친 것을 쌓이는 속도로 바꾼다",
    claim: "같은 일이 반복되면 구조나 도구를 바꿉니다.",
    facts: [
      "설정 페이지 80여 개에 권한 처리까지 포함한 공통 패턴을 적용",
      "업무 흐름의 단계마다 Claude Code 스킬을 만들어 설치 패키지로 팀에 공유",
      "AI PR 리뷰 서버로 리뷰 대기 4~8시간을 1~2분으로 단축",
    ],
  },
  {
    title: "AI를 남보다 먼저 일에 붙인다",
    claim: "만든 것은 직접 업무에 먼저 써 봅니다.",
    facts: [
      "AI PR 리뷰 서버와 Claude Code 스킬",
      "퇴근 뒤 리오픈 이슈를 처리하는 무인 에이전트",
      "기획자가 실제 값을 조회해 시안을 만들도록 한 디자인 MCP",
    ],
  },
];

export const officeIntro = [
  "쿠리만쥬 오피스는 Orca라는 에이전트 실행 환경 위에 역할이 다른 봇 일곱을 두고 일을 나눠 맡기는 체계입니다. 봇마다 SOUL.md에 정체성과 일하는 방식을 적고 MEMORY.md에 누적 기억을 쌓아 페르소나를 부여합니다. 프로젝트마다 그룹 대화방을 만들어 봇들을 한곳에 모으고, 서로를 이름으로 불러 일을 넘기게 합니다. 2026년 12월 3일에 역할을 확정했습니다.",
  "봇 하나는 폴더 하나입니다. SOUL.md, MEMORY.md, 사실의 상세를 적는 memory 폴더, 산출물을 두는 reports 폴더가 들어 있고 봇은 Claude Code 세션으로 돌아갑니다. 무거운 일은 워커라는 하위 세션을 띄워 맡기고 끝나면 닫습니다. 정해진 시각의 일은 Orca의 자동화가 봇을 깨웁니다.",
];

export const processFlow: Flow = {
  label: "요청 접수, 담당 봇 배정, 워커 실행, 검수, 보고 순서로 일이 흘러가는 애니메이션",
  variant: "step",
  steps: [
    { label: "요청 접수", sub: "그룹방에 요청이 올라온다" },
    { label: "담당 봇 배정", sub: "일의 담당 봇 하나만 답한다" },
    { label: "워커 실행", sub: "무거운 일은 하위 세션으로" },
    { label: "검수", sub: "다른 봇이 결과를 확인한다" },
    { label: "보고", sub: "근거와 함께 한 곳에 모은다" },
  ],
};

export const processNotes = [
  "그룹방에서는 부른 봇이나 일의 담당 봇 하나만 답합니다. 남의 몫인 일은 손대지 않고 맥락과 근거를 적어 handoff로 넘기며, 같은 일을 둘이 동시에 하지 않습니다.",
  "만든 쪽이 스스로 승인하지 않습니다. 개발자 봇이 끝낸 건은 테스터 봇이 확인하고, 결함이 나오면 일이 개발자 봇으로 돌아갑니다.",
  "워커를 띄울 때는 일의 무게에 맞춰 모델을 고릅니다. 단순 검색은 가벼운 모델, 문서와 조회는 중간 모델, 여러 파일 구현과 디버깅, 보안 분석, 코드 리뷰에만 가장 큰 모델을 씁니다.",
];

export interface Bot {
  name: string;
  icon: string;
  role: string;
  frontend: string;
  schedule?: string;
}

export const bots: Bot[] = [
  {
    name: "사서",
    icon: "/images/skills/report.png",
    role: "아침 통합 보고와 자료 조사",
    frontend:
      "봇마다 따로 남기는 산출물을 매일 아침 한 장의 HTML 보고서로 모읍니다. 프론트엔드 파트는 이 한 장으로 어제 처리한 이슈와 오늘 볼 것을 확인합니다. 새 라이브러리나 브라우저 동작처럼 구현 전에 확인할 자료는 사서 봇이 먼저 찾아 출처와 함께 정리하고, 목요일에는 한 주 일을 모아 주간업무보고 초안을 씁니다.",
    schedule: "매일 9시 아침 보고 · 목요일 주간업무보고 초안을 설계한 사례",
  },
  {
    name: "기획자",
    icon: "/images/skills/register.png",
    role: "기획과 계획서",
    frontend:
      "구현을 시작하기 전에 무엇을 만들지와 만들지 않을 것을 계획서로 먼저 적습니다. 화면 단위로 쓰기 때문에 개발자 봇은 계획서만 읽고도 어떤 화면을 어떤 순서로 만들지 알 수 있습니다. 새 아이디어는 시제품으로 먼저 만들어 보고 버릴지 키울지를 판단합니다.",
  },
  {
    name: "개발자",
    icon: "/images/skills/dev.png",
    role: "구현과 PR",
    frontend:
      "이슈와 PR, 리오픈 이슈 처리, 배포를 맡습니다. 리오픈된 이슈는 코드를 고치기 전에 이전 수정이 릴리스 브랜치에 머지됐는지, 서버가 내려주는 번들에 그 수정이 들어 있는지부터 확인해서 결함이 없는 코드를 다시 고치는 일을 막습니다. 근거가 확실한 건만 PR로 올립니다.",
    schedule: "리오픈 이슈 처리 파이프라인을 설계한 사례",
  },
  {
    name: "테스터",
    icon: "/images/skills/qa.png",
    role: "QA와 회귀 확인",
    frontend:
      "개발을 마친 이슈를 검수 환경에서 실제 화면으로 확인합니다. 통과하면 이슈를 Tested로 전환하고 결함이 나오면 재현 절차와 함께 개발자 봇으로 돌려보냅니다. 고친 곳만 보지 않고 같은 코드를 쓰는 다른 화면에서 회귀가 없는지도 확인합니다.",
  },
  {
    name: "집배원",
    icon: "/images/skills/deploy.png",
    role: "전달과 발송",
    frontend:
      "메신저와 메일 발송, 업무 트래커의 검증 이슈 완료 전환, 리뷰어로 지정된 PR의 승인 감시를 맡습니다. 외부로 나가는 것은 승인을 받은 뒤에만 보냅니다. 리뷰 요청이 오래 묵지 않도록 PR 승인 감시를 짧은 주기로 돌리게 설계했습니다.",
    schedule: "검증 완료 전환과 PR 승인 감시를 정해진 주기로 돌리도록 설계한 사례",
  },
  {
    name: "보안관",
    icon: "/images/icons/security.webp",
    role: "보안 점검과 공개물 검수",
    frontend:
      "프론트엔드 저장소의 의존성을 매일 점검하고 버전을 올리면 해결되는 항목은 갱신 PR까지 올리도록 설계했습니다. 외부에 내보내는 글과 화면은 공개하기 전에 한 번 더 읽어 회사 안에서만 쓰는 이름이나 민감한 값이 섞이지 않았는지 검수합니다. 내부 취약점 자료는 외부로 보내지 않습니다.",
    schedule: "전날 대비 차이를 보고하는 의존성 점검 파이프라인을 설계·구현한 사례",
  },
  {
    name: "관리인",
    icon: "/images/icons/automation.webp",
    role: "머신과 환경 관리",
    frontend:
      "봇들이 돌아가는 머신의 디스크 여유와 부하, 자동화 잡, 공용 설정을 돌봅니다. 공용 설정은 관리인 봇만 고치고 다른 봇은 요청만 합니다. 개발 서버와 빌드가 한 머신에서 겹쳐 느려지는 일을 봇이 아니라 환경의 문제로 분리해서 다룹니다.",
    schedule: "5분마다 디스크와 메모리 확인",
  },
];

export const setupSteps: Flow = {
  label: "목표 설정, SOUL.md 설계, 운영 연결 순서로 역할을 부여하는 애니메이션",
  variant: "step",
  steps: [
    { label: "목표 정하기", sub: "이 봇이 맡을 일과 맡지 않을 일" },
    { label: "SOUL.md 작성", sub: "정체성과 일하는 방식" },
    { label: "MEMORY.md 연결", sub: "사실 한 줄씩 쌓기" },
    { label: "트리거 연결", sub: "정해진 시각에 깨우기" },
    { label: "운영하며 고치기", sub: "틀린 점을 규칙으로 남기기" },
  ],
};

export interface Technique {
  name: string;
  what: string;
  example: string;
}

export const techniques: Technique[] = [
  {
    name: "페르소나 프롬프팅",
    what: "봇이 누구인지와 어떤 관점으로 일하는지를 SOUL.md 첫머리에 적습니다. 같은 요청도 사서와 보안관이 다른 기준으로 답하게 만드는 장치입니다.",
    example: "사서는 근거와 출처를 먼저 찾고, 보안관은 위험부터 봅니다.",
  },
  {
    name: "규칙과 Never 절",
    what: "해야 할 일보다 하지 말아야 할 일을 먼저 못 박습니다. 어기면 되돌리기 어려운 것만 골라 금지 문장으로 적습니다.",
    example: "남의 몫인 일은 손대지 않는다. 공용 설정은 고치지 않고 요청만 한다. 내부 취약점 자료는 외부로 보내지 않는다.",
  },
  {
    name: "메모리 설계",
    what: "MEMORY.md에는 사실 한 줄만 두고 상세는 memory 폴더의 주제별 파일로 뺍니다. 매번 읽는 문서는 짧게 유지하고 필요할 때만 상세를 펼칩니다.",
    example: "사실 한 줄은 MEMORY.md에, 근거와 맥락은 memory/주제.md에 둡니다.",
  },
  {
    name: "자동화 트리거",
    what: "봇은 부르기 전에는 움직이지 않습니다. 정해진 시각마다 Orca 자동화가 봇을 깨우고, 시각에 맞는 일이 SOUL.md에 적혀 있어 깨어나면 바로 그 일을 합니다.",
    example: "아침 보고, 의존성 점검과 리오픈 이슈 처리, 주간업무보고 초안 같은 일정을 이렇게 설계했습니다.",
  },
  {
    name: "승인 게이트",
    what: "외부로 나가거나 되돌리기 어려운 동작 앞에 사람의 승인을 둡니다. 승인 전에는 초안까지만 만들고, 승인한 뒤에 보냅니다.",
    example: "메신저와 메일 발송, 공개 게시, 제출은 승인 뒤에만 실행합니다.",
  },
];

export interface Practice {
  title: string;
  body: string;
}

export const practices: Practice[] = [
  {
    title: "아침 보고",
    body: "트리거가 아침 9시에 사서 봇을 깨우면 전날부터 쌓인 각 봇의 산출물을 모아 한 장의 HTML 보고서를 만듭니다. 메모리 설계 덕분에 어제 이어진 일과 새 일을 구분해서 씁니다.",
  },
  {
    title: "자료 조사 메일",
    body: "구현 전에 확인할 라이브러리나 브라우저 동작은 사서 봇이 출처와 함께 조사해 정리하고, 집배원 봇이 승인을 받은 뒤 메일로 전달하도록 나눴습니다. 확인되지 않은 내용은 추정이라고 표시하게 규칙으로 남겼습니다.",
  },
  {
    title: "영상 제작 분업",
    body: "기획자 봇이 장면별 계획서를 쓰고, 장면마다 따로 만든 뒤 이어 붙이는 스크립트가 하나의 영상으로 묶습니다. 공개하기 전에는 보안관 봇이 화면과 문구를 검수합니다.",
  },
  {
    title: "머신 점검",
    body: "관리인 봇이 봇들이 도는 머신의 디스크와 메모리를 짧은 주기로 확인하고, 여유가 줄면 동시에 띄우는 워커 수를 조절합니다. 공용 설정은 관리인 봇만 고치고 다른 봇은 요청만 합니다.",
  },
];

export interface Automation {
  id: string;
  title: string;
  problem: string;
  design: string[];
  result: string;
  flow: Flow;
  video?: { src: string; poster: string; label: string };
}

export const automations: Automation[] = [
  {
    id: "sentry",
    video: { src: "/videos/office-sentry.mp4", poster: "/videos/office-sentry-poster.jpg", label: "Sentry 오류 처리와 주간 보고 흐름 영상" },
    title: "Sentry 주간 보고 자동화",
    problem:
      "모든 JS 오류를 수집하다 보니 고객에게 영향을 준 에러가 불필요한 오류에 묻혔고, 알림이 너무 많아 운영팀이 무엇부터 대응할지 판단하기 어려웠습니다.",
    design: [
      "수집 단계에서 흰 화면을 일으키는 에러와 API 5xx만 통과시키고 같은 API 에러는 fingerprint로 묶었습니다. 이벤트마다 고객사 식별자를 태그로 달았고 앱 3개에 적용했습니다.",
      "매주 목요일 앱 3개의 최근 7일 에러를 발생량과 영향받은 사용자 수, 5xx 여부로 P0부터 P3까지 등급을 매겨 파트에 메일로 보냅니다. 등급은 코드가 정하고 Claude는 원인 추정과 권장 조치 문장만 씁니다.",
      "Sentry의 발생 횟수가 누적값이라 일별 데이터를 합산하고 진행 중인 당일을 빼서, 매주 약 14% 적게 집계되던 편향을 막았습니다.",
      "초기에 인증 토큰 만료와 요약 호출 멈춤으로 메일이 여러 번 빠졌습니다. 요약 호출에 제한 시간을 두고 수집과 발송을 분리해, 보고서가 준비되지 않으면 발송 작업이 실패로 끝나 별도 경로로 알림이 오게 고쳤습니다.",
    ],
    result: "대시보드에는 실제 장애에 해당하는 이슈만 남았고, 주간 보고는 구조를 바꾼 뒤 6주 연속 누락 없이 발송됐습니다.",
    flow: {
      label: "에러 수집에서 주간 메일 발송까지 이어지는 보고 애니메이션",
      variant: "report",
      steps: [
        { label: "에러 수집", sub: "흰 화면과 API 5xx만" },
        { label: "7일 집계", sub: "당일은 제외" },
        { label: "P0~P3 등급", sub: "코드가 판정" },
        { label: "Claude가 문장 작성", sub: "원인 추정과 권장 조치" },
        { label: "목요일 메일", sub: "실패하면 별도 경로로 알림" },
      ],
    },
  },
  {
    id: "cve",
    video: { src: "/videos/office-cve.mp4", poster: "/videos/office-cve-poster.jpg", label: "CVE 점검 파이프라인이 동작하는 모습 영상" },
    title: "CVE 점검 파이프라인",
    problem:
      "새 취약점은 매일 공개되는데 프론트엔드 저장소에는 설치된 구성요소가 2,000개 가까이 되어 사람이 일일이 확인하기 어려웠습니다.",
    design: [
      "전날 대비 차이를 보고하는 점검 파이프라인을 설계하고 구현했습니다. cve.org의 변경분을 받아 pnpm 잠금 파일의 설치 버전과 대조하고, 결과는 영향 있음, 확인 필요, 범위 밖으로 나눕니다. 제품명 체계가 달라 이름만 같은 다른 생태계의 제품은 걸러 냅니다.",
      "의존성 목록을 외부 조회 서비스에 보내지 않으려고 변경분을 내려받아 안에서 대조합니다. 하루를 건너뛰어도 마지막으로 확인한 시점부터 이어받아 누락되지 않게 설계했습니다.",
      "설치 버전이 해당돼도 취약한 기능을 쓰지 않으면 급하지 않습니다. 그래서 CVSS 7.0 이상이면 Claude가 읽기 전용으로 소스를 확인해 사용 여부와 근거를 적게 했습니다. 영향 판정은 AI에 맡기지 않고 버전 대조 결과만 따릅니다.",
      "처음에는 15건을 한 번에 맡겨 25분 제한을 넘겼습니다. 구성요소별로 나눠 병렬로 실행하자 40초 안팎으로 줄었습니다.",
    ],
    result: "파트원이 메일에서 새로 해당하는 취약점과 사용 여부, 올려야 할 버전을 확인하도록 만들었습니다. 이미 알린 취약점은 판정이 더 심각해졌을 때만 다시 알립니다. 정기 실행 등록은 아직 하지 않았습니다.",
    flow: {
      label: "취약점 변경분 수집에서 메일 발송까지 이어지는 감시 애니메이션",
      variant: "step",
      steps: [
        { label: "변경분 수집", sub: "cve.org 공개 데이터" },
        { label: "설치 버전 대조", sub: "코드가 판정" },
        { label: "사용 여부 확인", sub: "CVSS 7.0 이상, 읽기 전용" },
        { label: "메일 발송", sub: "새로 해당하는 것만" },
      ],
    },
  },
  {
    id: "review",
    video: { src: "/videos/office-review.mp4", poster: "/videos/office-review-poster.jpg", label: "AI 코드리뷰 흐름 영상" },
    title: "AI 코드리뷰",
    problem: "리뷰어의 일정에 따라 PR 하나를 리뷰받는 데 4~8시간이 걸렸고, 리뷰어마다 피드백의 품질도 달랐습니다.",
    design: [
      "코드 저장소의 웹훅으로 PR 이벤트를 받아 Claude Code CLI로 리뷰하고 인라인 댓글을 남기는 NestJS 서버를 만들었습니다.",
      "코드베이스의 맥락을 반영하도록 프로젝트 컨벤션 문서와 같은 저장소의 과거 리뷰를 골라 함께 전달했습니다. Claude 호출이 두 번 실패하면 Ollama 모델이 대신 리뷰합니다.",
      "위험한 PR을 가려내려고 변경 규모, 핵심 경로, 테스트 부재 등 7가지 기준으로 영향도를 100점 만점으로 계산하고, 기준(기본 70점) 이상이면 NEEDS_WORK로 표시했습니다.",
    ],
    result: "리뷰 응답 시간이 4~8시간에서 1~2분으로 줄었습니다. 반복되던 컨벤션 지적은 자동 리뷰가 처리해 리뷰어가 로직 검토에 집중할 수 있게 됐습니다.",
    flow: {
      label: "PR 등록에서 인라인 댓글까지 이어지는 리뷰 애니메이션",
      variant: "review",
      steps: [
        { label: "PR 등록", sub: "웹훅 수신" },
        { label: "Claude Code가 리뷰", sub: "컨벤션 문서와 과거 리뷰 참고" },
        { label: "영향도 점수", sub: "7가지 기준, 100점 만점" },
        { label: "인라인 댓글", sub: "70점 이상이면 NEEDS_WORK" },
      ],
    },
  },
];

/** 소개 영상 파일 경로. 영상이 준비되면 이 값만 채운다. */
export const OFFICE_VIDEO: string | null = null;
export const OFFICE_VIDEO_POSTER = "/videos/kurimanju-office-poster.webp";

export interface HighlightCard {
  title: string;
  claim: string;
  flow: Flow;
  facts: string[];
}

/** 홈 2026 Highlights의 두 칸 카드. 자세한 내용은 /office */
export const highlightCards: HighlightCard[] = [
  {
    title: "구성",
    claim: "봇마다 페르소나를 주고, 프로젝트별 그룹방에서 일을 넘깁니다.",
    flow: {
      label: "페르소나 부여에서 그룹방 오케스트레이션까지 이어지는 구성 애니메이션",
      variant: "step",
      steps: [
        { label: "SOUL.md", sub: "정체성과 규칙" },
        { label: "MEMORY.md", sub: "누적 기억" },
        { label: "그룹방", sub: "담당 봇 하나가 답함" },
        { label: "검수와 보고", sub: "다른 봇이 확인" },
      ],
    },
    facts: [
      "봇 일곱: 사서, 기획자, 개발자, 테스터, 집배원, 보안관, 관리인",
      "되돌리기 어려운 동작은 승인 뒤에만 실행",
    ],
  },
  {
    title: "운영 자동화",
    claim: "보고와 점검을 파이프라인으로 설계하고 구현했습니다.",
    flow: {
      label: "아침 보고, Sentry 주간 보고, CVE 점검, AI 코드리뷰가 차례로 이어지는 운영 자동화 애니메이션",
      variant: "report",
      steps: [
        { label: "아침 보고", sub: "봇별 산출물을 한 장으로" },
        { label: "Sentry 주간 보고", sub: "P0~P3 등급" },
        { label: "CVE 점검", sub: "전날 대비 차이 보고" },
        { label: "AI 코드리뷰", sub: "4~8시간 → 1~2분" },
      ],
    },
    facts: [
      "Sentry 주간 보고는 구조를 바꾼 뒤 6주 연속 누락 없이 발송",
      "PR 리뷰 응답 4~8시간에서 1~2분으로 단축",
    ],
  },
];
