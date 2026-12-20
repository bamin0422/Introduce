import ProjectCard from "./ProjectCard";
import Reveal from "@web/components/motion/Reveal";
import TiltCard from "@web/components/motion/TiltCard";
import { ProjectInfo } from "./types";

const projects: ProjectInfo[] = [
  {
    keyword: "쿠리만쥬 오피스",
    title: "AI 에이전트 팀 운영",
    metrics: [
      { value: "7", label: "역할별 봇" },
      { value: "4", label: "그룹 대화방" },
      { value: "9", label: "정기 자동화" },
    ],
    href: "/office",
    image: "/videos/kurimanju-office-16x9.gif",
    imageAlt: "쿠리만쥬 오피스 소개 영상의 미리보기 GIF. 누르면 /office로 이동합니다.",
    summary: "이슈 처리, 검수, 의존성 점검, 리뷰 요청, 보고를 역할이 다른 봇 일곱이 나눠 맡습니다. 소개 영상과 사례는 /office에서 볼 수 있습니다.",
    points: [
      "봇마다 SOUL.md에 정체와 일하는 방식을, MEMORY.md에 누적 기억을 둡니다.",
      "삭제, 외부 게시, 운영 배포처럼 되돌리기 어려운 일만 사람이 승인합니다.",
    ],
    techStack: "Orca, Claude Code, Sentry MCP, Jira REST API, ego-browser",
  },
  {
    keyword: "Notwork",
    title: "버그 재현 및 원인 분석을 위한 Chrome 확장 프로그램",
    metrics: [{ value: "v1.0.0", label: "Chrome 웹 스토어 공개(2026.09)" }],
    urlList: [
      {
        name: "Chrome 웹 스토어",
        href: "https://chromewebstore.google.com/detail/notwork/gpfgnliedioiefhkgmjbdkmempmjkdfc",
      },
    ],
    image: "/images/work/notwork-popup.webp",
    imageAlt: "Notwork 팝업 화면. 녹화할 탭을 고르고 녹화 시작을 누릅니다.",
    summary: "고객 화면을 녹화하며 HAR와 네트워크, 콘솔 로그를 함께 캡처해 전달하는 도구입니다. 직접 만들어 Chrome 웹 스토어에 배포했고, 지금은 운영 이슈 원인 분석에 직접 활용합니다.",
    points: [
      "문제: 고객은 개발자 도구를 열 수 없어 원격 대응 때 재현 근거 부족. Sentry는 비용 때문에 필요한 로그만 수집합니다.",
      "해결: Chrome DevTools Protocol로 버그 구간의 네트워크 요청과 콘솔 로그를 한 타임라인에 기록하고 쿠키와 토큰을 마스킹합니다. HAR 포함 zip 하나로 내보냅니다.",
      "배포: 사내 보안 프로그램의 설치 차단, 2026년 9월 Chrome 웹 스토어 공개",
    ],
    techStack: "WXT, Manifest V3, Chrome DevTools Protocol",
  },
  {
    keyword: "Dr. Serial",
    title: "Serial, TCP, UDP, BLE 장비 통신을 보고 LLM이 분석하는 Electron 앱",
    metrics: [{ value: "v1.2.0", label: "최신 릴리스(2026.03)" }],
    icon: "p-drserial",
    period: "2025.01 ~",
    urlList: [
      { name: "Website", href: "https://dr-serial-website.vercel.app" },
      { name: "GitHub", href: "https://github.com/bamin0422/dr-serial" },
    ],
    summary: "Serial, TCP, UDP, BLE 장비 통신을 Electron 앱 하나에서 보고, 연결한 LLM이 받은 데이터를 분석합니다.",
    points: [
      "Anthropic, OpenAI, Gemini, Ollama 등 LLM을 연결해 씁니다.",
      "Google 로그인, 설정 동기화, 자동 업데이트를 갖췄고 3개 OS 빌드를 자동화했습니다.",
    ],
    techStack:
      "Electron, React, TypeScript, electron-vite, Tailwind CSS, Radix UI, Zustand, LangChain, serialport, Supabase, electron-updater",
  },
  {
    keyword: "Portfolio",
    title: "로컬 포트 관리 데스크톱 앱",
    metrics: [{ value: "62~79ms", label: "포트 자동 스캔(기존 1,253ms)" }],
    icon: "p-portfolio",
    image: "/images/projects/portfolio-demo.gif",
    imageAlt: "Portfolio 앱에서 포트 목록과 미리보기, Claude 명령을 사용하는 데모",
    period: "2026.07 ~",
    urlList: [
      { name: "GitHub", href: "https://github.com/bamin0422/portfolio" },
      { name: "Download", href: "https://github.com/bamin0422/portfolio/releases/latest" },
    ],
    summary: "로컬 포트 관리 데스크톱 앱입니다. 개발 서버를 여러 개 띄울 때 어느 포트가 무엇인지 보여 줍니다.",
    points: [
      "Electron 웹뷰를 Claude가 직접 조작하는 MCP 서버를 앱에 내장했습니다.",
      "포트 자동 스캔은 약 16~20배 빨라졌습니다. 1,253ms에서 62~79ms로 줄었습니다.",
    ],
    techStack: "Electron, JavaScript, MCP, Claude Code CLI",
  },
];

export function ProjectsSection() {
  return (
    <section id="project" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">Projects</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((projectInfo, i) => (
          <Reveal key={projectInfo.keyword} delay={(i % 2) * 0.08}>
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
