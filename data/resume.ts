/** 사이트 내용의 기준은 이력서 v37(2026-12-18)입니다. 여기에 없는 사실과 숫자는 넣지 않습니다. */

export interface Award {
  title: string;
  prize: string;
  issuer: string;
  date: string;
  note?: string;
}

export interface Publication {
  title: string;
  date: string;
}

export interface ContactInfo {
  name: string;
  url: string;
}

/** 경력 카드 한 장. 위쪽 요약 카드와 아래쪽 상세 카드가 같은 데이터를 씁니다. */
export interface CareerItem {
  id: string;
  /** 요약 카드 제목 */
  title: string;
  /** 기술 스택. 쉼표로 구분 */
  stack: string;
  /** 한 줄 결과 */
  result: string;
  /** 상세 불릿. 상황, 행동, 결과 순서의 짧은 문장 */
  bullets: { text: string; subs?: string[] }[];
  /** 사이트 안 상세 페이지 */
  detailLink?: { label: string; href: string };
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  items: CareerItem[];
}

export interface SkillRow {
  label: string;
  items: string;
}

export const INTRO = [
  "Learn Once, Write Anywhere를 모토로, 한 번 배운 기술을 여러 분야에 이어 일을 자동화하고 사람들을 돕는 연결의 가치를 아는 프론트엔드 개발자입니다.",
  "안드로이드 개발자로 커리어를 시작해 2023년부터 그룹웨어 다우오피스 4.0의 프론트엔드를 만들고 운영하고 있습니다.",
  "외부 도구를 붙이기 어려운 사내망 환경에서 AI 코드리뷰, 취약점 감시, 업무 자동화 도구를 직접 만들어 팀에 나눠 왔습니다.",
];

/** About me 아래 "이렇게 배우고 일합니다" 블록. 근거는 이력서 v36의 사실만 쓴다. */
export const HOW_I_WORK: { label: string; text: string }[] = [
  {
    label: "재현부터 만듭니다",
    text: "원인을 모르는 장애는 추측으로 고치기 전에 재현할 방법부터 만듭니다. 토큰 만료는 개발 전용 디버깅 도구로, 오류 화면은 Playwright로 세션 응답을 바꿔서, 첨부 드롭은 실제 Chrome 드래그 로그로 재현했습니다.",
  },
  {
    label: "측정으로 가설을 가릅니다",
    text: "느리다는 피드백은 홈과 메일함을 10회 오가며 힙을 재서 누수가 아님을 확인한 뒤 리소스를 줄 단위로 봤습니다. Pod 재기동은 종료 사유가 Completed, 종료 코드 0이어서 OOM 가설을 버렸습니다.",
  },
  {
    label: "배운 개념을 옮깁니다",
    text: "안드로이드 ViewModel의 화면과 로직 분리는 웹의 커스텀 훅, Jotai, TanStack Query로 이었습니다. 웹에서 쓰던 React로 데스크톱 앱도 만들었습니다.",
  },
  {
    label: "판정은 코드가 합니다",
    text: "Sentry 등급과 CVE 영향 판정은 코드 규칙이 정합니다. Claude는 원인 추정과 설명 문장만 씁니다.",
  },
];

export const experience: Experience[] = [
  {
    company: "다우기술",
    position: "Frontend Developer",
    period: "2023.07 ~ 현재",
    items: [
      {
        id: "daouoffice",
        title: "다우오피스 4.0 프론트엔드 구축과 운영",
        stack: "Next.js, TypeScript, Jotai, TanStack Query, Turborepo",
        result: "Backbone 레거시 번들 233개를 모노레포로 단계 이관, 릴리스 41건, 담당 이슈 1,545건 중 1,497건 종결",
        bullets: [
          {
            text: "Backbone 기반 3.0에서 React 모노레포 4.0으로 단계 이관",
            subs: [
              "설정 페이지 80여 개와 대시보드 가젯이 번들 하나에 얽혀 의존성 충돌이 잦고 빌드가 오래 걸렸습니다.",
              "pnpm Workspace와 Turborepo로 모노레포를 구성하고 가젯 40여 개를 독립 패키지로 분리했습니다. 설정 페이지의 레이아웃, 훅, 권한 처리는 한 패턴으로 통일했습니다.",
              "수정한 패키지만 다시 빌드합니다. 새 설정 페이지를 만들면 권한 처리가 함께 붙습니다.",
            ],
          },
          { text: "임직원포탈이 무겁다는 피드백을 받았지만 메모리 누수인지 리소스 문제인지 알 수 없었습니다. 홈과 메일함을 10회 오가며 힙을 재 누수가 아님을 확인했습니다. 모든 화면의 공통 리소스를 줄 단위로 분석해 두 번 불러오던 6.35MB를 찾아 제거했습니다. 리소스에 revision 버전을 붙이고 Nginx Cache-Control을 정리해 배포 뒤 구버전이 남던 문제도 해결했습니다. 배포마다 캐시가 무효화됩니다." },
          { text: "안드로이드에서 ViewModel로 화면과 로직을 나누던 기준을 웹에도 가져왔습니다. 로직은 커스텀 훅, Jotai, TanStack Query로 분리했습니다." },
          { text: "4.0.3부터 4.5.6.2까지 릴리스 41건을 맡았습니다." },
        ],
      },
      {
        id: "incident",
        title: "운영 장애와 리오픈 결함 원인 추적",
        stack: "React, Radix UI, Playwright, Grafana, Vitest, Kubernetes",
        result: "고객사 하루 3,399건 뜨던 오류 화면 제거, 웹메일 React 전환 결함 44건 처리",
        bullets: [
          {
            text: "서버는 정상인데 오류 화면이 뜨던 문제",
            subs: [
              "200 응답에도 고객사 4곳에서 하루 3,399건 오류 화면이 떴습니다. 같은 시기 핫픽스 뒤에는 캘린더와 전자결재 장애로 140개사 353명이 영향을 받았습니다.",
              "Playwright로 세션 응답을 바꾸고 청크 요청을 막아 증상을 하나씩 재현했습니다. Grafana 운영 로그와 비교해 원인을 분리했습니다.",
              "렌더 가드가 정상 화면을 빈 화면으로 오판하는 경로가 세 가지였습니다. 판정을 다듬는 대신 오류 화면 자동 이동을 제거했고 실제 앱 점검 18건을 통과했습니다.",
            ],
          },
          {
            text: "웹메일 React 전환 결함과 리오픈",
            subs: [
              "JSP 웹메일을 React로 옮기며 빠진 가드와 데이터 계약 때문에 결함이 몰렸습니다. 합성 이벤트로는 재현되지 않아 리오픈이 반복됐습니다.",
              "첨부 드롭 오버레이가 사라지지 않는 결함은 실제 Chrome에서 드래그 로그를 남겨 추적했습니다. 유휴 타이머, drop 이벤트 전파 차단, relatedTarget이 null로 들어오는 문제까지 원인 세 가지를 PR 3건으로 나눠 고쳤습니다.",
              "리오픈 이슈는 이전 수정이 머지됐는지와 서버가 내려주는 번들에 들어 있는지부터 확인합니다. 번들이 구버전이면 코드를 고치지 않고 다시 배포합니다.",
              "결함 44건을 처리했습니다. 결함 아님으로 분류됐던 10건 중 5건이 실제 결함이었습니다. 깨져 있던 메일 목록 테스트 126개도 복구했습니다.",
            ],
          },
          {
            text: "토큰이 만료되면 흰 화면이 남던 문제",
            subs: [
              "개발 환경에서만 동작하는 디버깅 도구로 만료 상황을 재현했습니다. 여러 요청이 동시에 401을 받고 각자 토큰을 갱신하는 경쟁 상태였습니다. 갱신이 끝나도 화면을 다시 불러오지 않아 흰 화면이 남았습니다.",
              "갱신 잠금을 잡은 요청 하나만 토큰을 갱신합니다. 나머지는 큐에 대기시켰다가 갱신 뒤 재시도합니다. 모듈별 재현 시나리오를 모두 확인한 뒤 디버깅 도구는 제거했습니다.",
              "모바일 웹뷰는 웹과 앱이 따로 하던 갱신을 WebBridge로 앱 하나에 합쳤습니다.",
            ],
          },
          {
            text: "운영 Pod가 반복해서 재기동되던 문제",
            subs: [
              "메모리 부족이 먼저 의심됐지만 종료 사유가 OOMKilled가 아니라 Completed, 종료 코드 0이었습니다. 그래서 OOM 가설을 버렸습니다.",
              "상태 검사가 Node.js 응답에 묶여 있어 응답이 늦어지면 재기동이 반복되는 구조를 원인으로 진단했습니다.",
            ],
          },
        ],
      },
      {
        id: "sentry",
        title: "Sentry 도입과 주간 에러 보고 자동화",
        stack: "@sentry/nextjs, React ErrorBoundary, Python, Claude API",
        result: "앱 3개에 수집 기준 적용, 주간 보고 6주 연속 누락 없이 발송",
        bullets: [
          {
            text: "팀에 Sentry를 처음 도입했지만 모든 JS 오류를 모으자 고객에게 영향을 준 에러가 묻히고 알림이 넘쳤습니다.",
            subs: [
              "beforeSend에서 흰 화면 에러와 API 5xx만 남겼습니다. fingerprint로 같은 API 에러를 묶고 고객사 태그를 달아 CS 문의 때 바로 찾게 했습니다. 앱 3개에 적용했습니다.",
              "매주 목요일 7일치 에러를 P0~P3로 나눠 메일로 보냅니다. 등급은 코드가 정하고 원인 추정 문장만 Claude가 씁니다.",
              "Sentry의 발생 횟수는 누적값이라 일별 데이터를 합산했습니다. 진행 중인 당일은 뺐습니다. 매주 약 14% 적게 집계되던 편향을 막았습니다.",
              "발송 누락을 고쳐 6주 연속 누락 없이 발송했습니다.",
            ],
          },
        ],
      },
      {
        id: "security",
        title: "보안 이슈 259건 분석과 CVE 감시",
        stack: "CSP, DOMPurify, CVE JSON 5, pnpm, Dependency-Track",
        result: "4xx 응답 43,083건 전수조사, 설치 구성요소 2,000개 가까이를 매일 새 CVE와 대조",
        bullets: [
          {
            text: "보안 이슈 259건을 소스와 대조하고 4xx 응답 43,083건을 전수조사해 우선순위 근거를 만들었습니다.",
            subs: [
              "4xx의 80.5%가 스캐너의 404임을 밝혀 실제 계정 탈취 시도와 구분했습니다. 조직은 이 보고서로 보안 작업 순서를 정했습니다.",
              "CSP Report-Only, nosniff, 리다이렉트 검증을 도입했습니다. CSP 영향은 배포 전에 Chrome DevTools Protocol로 응답 헤더를 주입해 확인했습니다. 이 방법은 팀 절차로 남겼습니다.",
              "민감정보를 콘솔에 찍던 67개 파일은 하나씩 고치지 않고 빌드 단계에서 일괄 제거해 레거시 번들 233개에 적용했습니다.",
            ],
          },
          {
            text: "설치 구성요소 2,000개 가까이를 매일 새 CVE와 대조해 우리 서비스에 해당하는 것만 알리는 감시 메일을 만들었습니다. (2026.11~)",
            subs: [
              "의존성 목록을 외부 조회 서비스로 보내지 않도록 CVE 변경분을 내려받아 사내에서 대조합니다.",
              "CVSS 7.0 이상은 Claude가 소스에서 실제 사용 여부를 확인합니다. 영향 판정은 버전 대조 결과만 따릅니다.",
              "처음에는 15건을 한 번에 맡겨 25분 제한을 넘겼습니다. 구성요소별로 나눠 병렬로 실행하자 40초 안팎으로 줄었습니다.",
            ],
          },
        ],
      },
      {
        id: "ai-tools",
        title: "사내망 환경을 위한 AI 개발 도구와 사내 전파",
        stack: "NestJS, Claude Code, MCP SDK, Orca",
        result: "AI PR 리뷰 서버 전사 사용, Claude Code 스킬 패키지 팀 공유, 기획자용 디자인 MCP",
        detailLink: { label: "쿠리만쥬 오피스 보기", href: "/office" },
        bullets: [
          { text: "사내망 설치형 Bitbucket Server 9을 쓰고 있어 CodeRabbit이나 Dependabot 같은 외부 도구를 붙일 수 없었습니다. AI를 업무에 써 보는 동료도 많지 않았습니다. 필요한 도구를 직접 만들어 팀에 나누는 쪽을 택했습니다." },
          {
            text: "AI PR 코드리뷰 서버",
            subs: [
              "10년 넘게 쌓인 서비스를 급히 이관한 뒤 결함 이슈가 수천 건 쌓였습니다. 리뷰 없이 승인만 누르고 머지되는 PR이 생겼습니다.",
              "Bitbucket 웹훅으로 PR을 받아 Claude Code CLI가 팀 컨벤션 문서와 과거 리뷰를 참고해 인라인 댓글을 남깁니다. 변경 규모, 핵심 경로, 테스트 부재 등 7가지 기준으로 위험한 PR을 표시합니다.",
              "전사로 퍼져 쓰였습니다. 반복되던 컨벤션 지적은 자동 리뷰가 맡습니다. 리뷰어는 로직 검토에 집중합니다.",
            ],
          },
          { text: "이슈 등록, 구현, 리뷰 요청, 배포 절차를 Claude Code 스킬로 만들어 설치 패키지로 사내에 공유했습니다. 팀원들도 설치해 씁니다." },
          { text: "기획자용 디자인 MCP에 화면 518개, CSS 클래스 3,012종, 디자인 토큰 624개를 담았습니다. 기획자가 실제 클래스와 토큰으로 AI 시안을 그립니다." },
          { text: "쿠리만쥬 오피스는 Orca 위에 역할별 AI 봇 팀을 꾸려 이슈 처리부터 검수와 보고까지 맡깁니다. 저는 승인이 필요한 결정에 집중합니다." },
        ],
      },
      {
        id: "notwork",
        title: "품질관리팀을 위한 버그 구간 녹화 Chrome 확장",
        stack: "WXT, Manifest V3, Chrome DevTools Protocol",
        result: "고객 환경의 요청, 응답, 콘솔을 zip 하나로 남기는 원격 대응 도구",
        bullets: [
          {
            text: "notwork를 만든 이유는 이렇습니다. Sentry는 비용 때문에 필요한 로그만 쌓고 있었습니다. 고객은 개발자 도구를 열 수 없어 원격 대응 때 재현 근거가 부족했습니다.",
            subs: [
              "품질관리팀과 고객지원이 설치해 버그 구간의 요청, 응답, 콘솔을 같은 시간축으로 묶어 zip 하나로 남기는 확장을 만들었습니다. 쿠키와 토큰은 마스킹합니다.",
              "사내 보안 프로그램이 설치를 막아 배포하지는 못했습니다. 지금은 운영 이슈의 원인을 찾을 때 제가 직접 씁니다.",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "다우기술",
    position: "Android Developer",
    period: "2022.11 ~ 2023.07",
    items: [
      {
        id: "android",
        title: "삐약삐약 안드로이드 앱 운영과 2차 개발",
        stack: "Kotlin, KMM, WebView, Jenkins",
        result: "1.0.0.0부터 1.0.2.4까지 운영, 구글플레이 배포 자동화",
        bullets: [
          { text: "웹과 네이티브를 오가는 화면을 WebBridge로 연결했습니다. Android와 iOS에 따로 있던 비즈니스 로직은 KMM으로 통합했습니다." },
          { text: "구글플레이 배포를 Jenkins 파이프라인으로 자동화해 출시노트까지 트랙별로 올라가게 했습니다." },
        ],
      },
    ],
  },
];

export const skills: SkillRow[] = [
  { label: "프론트엔드", items: "TypeScript, React, Next.js(App Router), Jotai, TanStack Query, Radix UI, Storybook, ECharts, Backbone.js" },
  { label: "테스트", items: "Vitest, Jest, Playwright, ego lite" },
  { label: "빌드·운영", items: "pnpm, Turborepo, Docker, Kubernetes, Nginx, Sentry, Grafana" },
  { label: "AI", items: "Claude Code(Skills, Hooks), MCP, Orca, Claude API, Ollama" },
  { label: "그 밖", items: "Android(Kotlin, KMM), Electron, NestJS" },
];

export const awards: Award[] = [
  {
    title: "제19회 임베디드 소프트웨어 경진대회 · 4차산업 기반 에너지 부문",
    prize: "우수상",
    issuer: "씨엔시티에너지",
    date: "2021.12",
    note: "팀 KOBOTBOARD",
  },
  {
    title: "정보통신 공공데이터 활용 아이디어 경진대회",
    prize: "우수상",
    issuer: "한국방송통신전파진흥원",
    date: "2020.11",
  },
];

export const publications: Publication[] = [
  { title: "자필 원고지 인식률 향상을 위한 원고지 특화 OCR 모델에 관한 연구", date: "2021.12" },
  { title: "딥러닝 기반 장애인 이동편의시설 인식을 통한 시각장애인 보행 보조 시스템에 관한 연구", date: "2021.06" },
];

export const resumeData = { awards, publications, experience, skills };
