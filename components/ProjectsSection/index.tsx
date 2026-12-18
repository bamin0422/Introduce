import ProjectCard from "./ProjectCard";
import Reveal from "@web/components/motion/Reveal";
import TiltCard from "@web/components/motion/TiltCard";
import { ProjectInfo } from "./types";
import { OFFICE_VIDEO_POSTER } from "@web/data/office";

const projects: ProjectInfo[] = [
  {
    keyword: "Orca 업무 봇 팀",
    metrics: [{"value": "7", "label": "역할별 봇"}, {"value": "1~2분", "label": "AI 코드리뷰 응답(기존 4~8시간)"}],
    title: "쿠리만쥬 오피스(Orca 위의 AI 봇 팀)",
    href: "/office",
    image: OFFICE_VIDEO_POSTER,
    imageAlt: "쿠리만쥬 오피스 소개 영상의 정지 화면",
    urlList: [{ name: "자세히 보기", href: "/office" }],
    startDate: "2026.12",
    endDate: "현재",
    problem: "담당이 다른 반복 업무(의존성 점검, 리오픈 이슈 처리, 통합 보고, 검증 전환)를 사람이 매번 직접 넘기고 확인했습니다.",
    actions: [
      "봇마다 SOUL.md로 정체성과 규칙을, MEMORY.md로 누적 기억을 주어 페르소나를 부여하고 프로젝트별 그룹방에서 일을 넘기게 했습니다.",
      "Sentry 주간 보고, 취약점 감시 메일, AI 코드리뷰를 이 체계 위에서 자동화했습니다.",
    ],
    results: ["봇 일곱이 정해진 시각에 깨어나 일합니다. 외부로 나가는 것은 승인 뒤에만 나갑니다.", "AI 코드리뷰로 리뷰 대기가 4~8시간에서 1~2분으로 줄었습니다."],
    techStack: "Orca, Claude Code, Remotion, MCP",
    icon: "automation",
  },
  {
    keyword: "포트 관리 IDE",
    metrics: [{"value": "3초", "label": "포트 감지 주기"}],
    title: "Portfolio(로컬 포트 관리 IDE형 데스크톱 앱)",
    image: "/images/projects/portfolio-demo.gif",
    imageAlt: "Portfolio 앱에서 포트 목록과 미리보기, Claude 명령을 사용하는 데모",
    urlList: [
      { name: "GitHub", href: "https://github.com/bamin0422/portfolio" },
      {
        name: "Download",
        href: "https://github.com/bamin0422/portfolio/releases/latest",
      },
      { name: "LinkedIn", href: "https://lnkd.in/p/gBYs3ZRH" },
    ],
    startDate: "2026.07",
    endDate: "현재",
    problem:
      "개발 서버를 여러 개 띄우면 어느 포트가 무엇인지 헷갈렸습니다. 미리보기와 로그도 여기저기 흩어졌습니다. AI에게 화면을 조작시키려면 브라우저 자동화 도구를 따로 띄워야 했습니다.",
    actions: [
      "열린 포트를 3초마다 감지해 프로세스와 경로를 보여 줍니다. 앱 안에서 웹 포트의 미리보기와 직접 띄운 서버의 실시간 로그를 함께 봅니다.",
      "앱에 MCP 서버를 내장해 Claude가 별도 브라우저 없이 앱 안 미리보기 화면을 직접 조작하게 했습니다.",
      "런타임 의존성 없이 만들고 macOS·Windows 빌드와 Homebrew 배포를 구성했습니다.",
    ],
    results: [
      "v0.1.2를 릴리스해 brew 한 줄로 설치할 수 있습니다.",
      "\"3000번 포트에서 메일쓰기 눌러줘\" 같은 말로 앱 안 화면이 움직입니다.",
    ],
    techStack:
      "Electron, JavaScript, HTML/CSS, MCP, Claude Code CLI, electron-builder, Homebrew",
    icon: "p-portfolio",
    visuals: [{"kind": "flow", "title": "앱이 하는 일", "steps": [{"label": "포트 감지", "sub": "lsof, 3초마다"}, {"label": "웹 포트인가?", "kind": "decision", "branch": "서버 로그 보기"}, {"label": "앱 안 미리보기"}, {"label": "Claude가 MCP로 조작", "kind": "end"}]}],
  },
  {
    keyword: "멀티 프로토콜 모니터",
    metrics: [{"value": "4종", "label": "통신 프로토콜"}, {"value": "5종", "label": "연결 LLM"}],
    title: "Dr Serial (구 HW Monitor)",
    image: "/images/projects/hw-monitor.jpg",
    imageAlt: "Dr Serial 소개 사이트의 연결, 분석, 디버깅 히어로와 앱 화면",
    urlList: [
      { name: "Website", href: "https://dr-serial-website.vercel.app" },
      { name: "GitHub", href: "https://github.com/bamin0422/dr-serial" },
      {
        name: "Download",
        href: "https://github.com/bamin0422/dr-serial/releases/latest",
      },
    ],
    startDate: "2025.01",
    endDate: "현재",
    problem:
      "Serial, TCP, UDP, BLE로 연결된 장비의 통신을 한 번에 볼 수 있는 데스크톱 도구가 없어, 프로토콜마다 다른 도구를 쓰거나 스크립트를 짜야 했습니다.",
    actions: [
      "Electron 앱 하나에서 네 가지 프로토콜을 지원했습니다.",
      "여러 LLM(Anthropic, OpenAI, Gemini, Ollama 등)을 연결해 받은 데이터를 자동으로 분석하게 했습니다.",
      "Google 로그인과 설정 동기화, 자동 업데이트, 3개 OS 빌드 자동화를 구성했습니다.",
    ],
    results: [
      "한 앱에서 프로토콜을 바꿔 가며 데이터를 실시간으로 볼 수 있습니다.",
      "LLM 분석으로 이상 패턴을 잡는지 실사용 검증 중입니다.",
    ],
    techStack:
      "Electron, React, TypeScript, electron-vite, Tailwind CSS, Radix UI, Zustand, LangChain, serialport, Supabase, electron-updater",
    icon: "p-drserial",
    visuals: [{"kind": "bars", "title": "한 앱에서 다루는 범위", "items": [{"label": "연결 LLM", "value": 5, "display": "5종", "detail": "Anthropic, OpenAI, Gemini, Groq, Ollama"}, {"label": "통신 프로토콜", "value": 4, "display": "4종", "detail": "Serial, TCP, UDP, BLE"}, {"label": "빌드 대상 OS", "value": 3, "display": "3종", "detail": "macOS, Windows, Linux"}]}],
  },
  {
    keyword: "사업자 조회 MCP",
    title: "사업자 등록번호 진위 여부 조회 MCP 서버",
    image: "/images/projects/mcp-business-check.jpg",
    imageAlt: "mcp_business_check_server GitHub 저장소 미리보기",
    urlList: [
      {
        name: "GitHub",
        href: "https://github.com/bamin0422/mcp_business_check_server",
      },
      {
        name: "Smithery AI",
        href: "https://smithery.ai/server/@bamin0422/mcp_business_check_server",
      },
    ],
    startDate: "2024.07",
    endDate: "2024.09",
    problem:
      "공공데이터포털의 사업자 조회 API를 AI 에이전트에서 바로 쓰려면 감싸 주는 서버가 필요했습니다. 누구나 설정 없이 띄울 수 있어야 했습니다.",
    actions: [
      "MCP 규격으로 구현해 Claude 같은 MCP 클라이언트에 바로 붙게 했습니다.",
      "REST API와 MCP 도구를 함께 제공합니다. Docker로 한 번에 배포되게 했습니다.",
    ],
    results: [
      "자연어로 사업자 진위를 조회할 수 있습니다. Smithery 마켓플레이스에도 공개했습니다.",
    ],
    techStack:
      "TypeScript, Node.js, Express.js, Docker, MCP, REST API, 공공데이터포털 API",
    icon: "p-bizcheck",
    visuals: [{"kind": "flow", "title": "자연어 질문이 조회 결과가 되기까지", "steps": [{"label": "Claude에 질문"}, {"label": "MCP 도구 호출"}, {"label": "공공데이터포털 API"}, {"label": "진위 결과", "kind": "end"}]}],
  },
  {
    keyword: "메뉴바 OTP",
    title: "OTPBar(메뉴바 일회용 코드 앱과 CLI)",
    urlList: [{"name": "GitHub", "href": "https://github.com/bamin0422/otpbar"}],
    startDate: "2026.09",
    endDate: "2026.09",
    problem: "일회용 로그인 코드를 메뉴바나 트레이에서 바로 쓰고 자동화 도구가 로그인 폼을 채울 때도 쓸 수 있는 도구를 만들었습니다.",
    actions: ["Google Authenticator 내보내기 QR을 가져와 계정별 코드를 macOS 메뉴바와 Windows 트레이에서 보여 줍니다.", "1.x는 비밀키를 운영체제 키체인에 두어 같은 사용자 권한의 프로그램이 읽을 수 있었습니다. 2.0에서 Rust와 Tauri 2로 다시 작성하면서 Argon2id와 XChaCha20-Poly1305로 봉인한 금고에 보관하게 했습니다."],
    results: ["CLI는 비밀키를 받지 않고 앱이 계산한 6자리 코드만 돌려받습니다."],
    techStack: "Rust, Tauri 2, Argon2id, XChaCha20-Poly1305, Homebrew",
  },
  {
    keyword: "critical script 인라인",
    title: "critical-inline(번들러 중립 critical script 인라인)",
    urlList: [{"name": "GitHub", "href": "https://github.com/bamin0422/critical-inline"}],
    startDate: "2026.08",
    endDate: "2026.08",
    problem: "API 프리페치나 웹뷰 브릿지 초기화처럼 메인 번들보다 먼저 실행해야 하는 코드를 TypeScript로 쓸 수 있게 하려고 만들었습니다.",
    actions: ["작성한 코드를 빌드할 때 esbuild로 컴파일해 HTML head의 인라인 script로 넣습니다.", "우아한형제들의 Vite 전용 플러그인 아이디어를 Vite, webpack, Rollup, esbuild, Rspack, Next.js에서 함께 쓸 수 있게 넓혔습니다."],
    results: ["번들러마다 다른 훅은 core와 unplugin 패키지가 처리합니다. 스크립트 크기 상한과 CSP nonce도 지원합니다."],
    techStack: "TypeScript, esbuild, unplugin, tsup, Vitest, changesets",
  },
  {
    keyword: "버그 구간 녹화",
    title: "notwork(버그 구간 녹화 Chrome 확장)",
    urlList: [{"name": "Download", "href": "https://github.com/bamin0422/notwork-download"}],
    startDate: "2026.09",
    endDate: "2026.09",
    problem: "버그가 난 구간의 네트워크 요청과 응답 본문, 콘솔 출력을 통째로 증거로 남기려고 만들었습니다.",
    actions: ["같은 시간축에 기록한 자료를 zip 하나로 내려받게 했습니다.", "쿠키와 토큰은 마스킹한 뒤 가린 값이 남았는지 다시 검사하고서 zip을 만듭니다."],
    results: ["WXT와 Manifest V3로 만들고 스토어 문안을 다섯 언어로 준비했습니다."],
    techStack: "TypeScript, WXT, Manifest V3, React, Vitest",
  },
];

export function ProjectsSection() {
  return (
    <section id="project" className="scroll-mt-24">
      <Reveal>
        
        <h2 className="section-title">Projects</h2>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((projectInfo, i) => (
          <Reveal key={projectInfo.title} delay={(i % 2) * 0.08}>
            <TiltCard className="h-full">
              <ProjectCard projectInfo={projectInfo} />
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
