import ProjectCard from "./ProjectCard";
import Reveal from "@web/components/motion/Reveal";
import TiltCard from "@web/components/motion/TiltCard";
import { ProjectInfo } from "./types";

const projects: ProjectInfo[] = [
  {
    keyword: "포트 관리 데스크톱 앱",
    metrics: [{ value: "62~79ms", label: "자동 스캔 시간(기존 1,253ms)" }],
    title: "Portfolio(로컬 포트 관리 데스크톱 앱)",
    image: "/images/projects/portfolio-demo.gif",
    imageAlt: "Portfolio 앱에서 포트 목록과 미리보기, Claude 명령을 사용하는 데모",
    urlList: [
      { name: "GitHub", href: "https://github.com/bamin0422/portfolio" },
      { name: "Download", href: "https://github.com/bamin0422/portfolio/releases/latest" },
    ],
    startDate: "2026.07",
    endDate: "현재",
    problem: "개발 서버를 여러 개 띄우면 어느 포트가 무엇인지 헷갈렸습니다.",
    actions: ["Electron 웹뷰를 Claude가 직접 조작하는 MCP 서버를 앱에 내장했습니다."],
    results: ["자동 스캔 1,253ms를 62~79ms로 줄였습니다."],
    techStack: "Electron, JavaScript, MCP, Claude Code CLI",
    icon: "p-portfolio",
  },
];

export function ProjectsSection() {
  return (
    <section id="project" className="scroll-mt-24">
      <Reveal>
        
        <h2 className="section-title">Projects</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 md:max-w-xl">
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
