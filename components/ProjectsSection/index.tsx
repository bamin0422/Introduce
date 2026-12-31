import ProjectCard from "./ProjectCard";
import TiltCard from "@web/components/motion/TiltCard";
import { ProjectInfo } from "./types";

const projects: ProjectInfo[] = [
  {
    keyword: "Portfolio",
    title: "Portfolio, 로컬 포트 관리 데스크톱 앱",
    icon: "p-portfolio",
    image: "/images/projects/portfolio-demo.gif",
    imageAlt: "Portfolio 앱에서 포트 목록과 미리보기, Claude 명령을 사용하는 데모",
    period: "2026.07 ~",
    urlList: [
      { name: "GitHub", href: "https://github.com/bamin0422/portfolio" },
      { name: "Download", href: "https://github.com/bamin0422/portfolio/releases/latest" },
    ],
    summary: "개발 서버를 여러 개 띄워 두면 포트마다 실행 중인 항목과 미리보기, 로그를 한곳에서 보기 어려워, 열린 포트를 감지하는 Electron 앱을 만들었습니다. Playwright로 조작할 수 없는 웹뷰에는 webContents 제어용 MCP 서버를 내장해 Claude가 미리보기를 직접 조작하도록 했습니다.",
    techStack: "Electron, JavaScript, MCP, Claude Code CLI",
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
    summary: "Serial, TCP, UDP, BLE 통신을 한 앱에서 확인하려고 React와 TypeScript 기반 Electron 앱을 만들었습니다. 수신 데이터는 LangChain으로 연동한 Anthropic, OpenAI, Gemini, Ollama의 LLM이 분석합니다. 설정은 Supabase로 동기화하고 macOS, Windows, Linux 빌드는 GitHub Actions로 자동화했습니다. 프로토콜별 실시간 통신 동작과 LLM 기반 이상 패턴 탐지는 직접 검증하고 있습니다.",
    techStack:
      "Electron, React, TypeScript, electron-vite, Tailwind CSS, Radix UI, Zustand, LangChain, serialport, Supabase, electron-updater",
  },
];

export function ProjectsSection() {
  return (
    <section id="project" className="scroll-mt-24">
      <h2 className="section-title">개인 프로젝트</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((projectInfo) => (
          <TiltCard key={projectInfo.keyword} className="h-full">
            <ProjectCard projectInfo={projectInfo} />
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
