import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@web/components/ui/card";
import { Badge } from "@web/components/ui/badge";
import { ParLabel, ParList } from "@web/components/ui/par";
import { Viz } from "@web/components/viz";
import { Metrics } from "@web/components/ui/metrics";
import { Button } from "@web/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { ProjectInfo } from "../types";

export interface Props {
  projectInfo: ProjectInfo;
}

export function ProjectCard({ projectInfo }: Props) {
  return (
    <Card className="relative flex flex-col h-full overflow-hidden">
      {projectInfo.image && projectInfo.href && (
        <div className="project-thumb">
          <img src={projectInfo.image} alt={projectInfo.imageAlt ?? projectInfo.title} loading="lazy" />
        </div>
      )}
      {projectInfo.image && !projectInfo.href && (
        <a
          href={projectInfo.urlList?.[0]?.href}
          target="_blank"
          rel="noopener noreferrer"
          className="project-thumb"
          tabIndex={-1}
          aria-hidden
        >
          <img
            src={projectInfo.image}
            alt={projectInfo.imageAlt ?? projectInfo.title}
            loading="lazy"
          />
        </a>
      )}
      <CardHeader>
        <div className="flex items-center gap-3">
          {projectInfo.icon && (
            <img src={`/images/icons/${projectInfo.icon}.webp`} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0" />
          )}
          <div className="min-w-0 flex-1">
            <CardTitle className="text-xl font-bold leading-snug tracking-tight">
              {projectInfo.href ? (
                <Link href={projectInfo.href} className="after:absolute after:inset-0 after:content-['']">
                  {projectInfo.keyword ?? projectInfo.title}
                </Link>
              ) : (
                projectInfo.keyword ?? projectInfo.title
              )}
            </CardTitle>
            {projectInfo.keyword && <p className="mt-0.5 text-[13px] text-muted-foreground">{projectInfo.title}</p>}
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
            {projectInfo.startDate}
            {projectInfo.endDate !== projectInfo.startDate && ` — ${projectInfo.endDate}`}
          </span>
        </div>
        <Metrics items={projectInfo.metrics} />
      </CardHeader>
      <CardContent className="flex-1 space-y-5">
        <div>
          <ParLabel kind="P" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {projectInfo.problem}
          </p>
        </div>
        <div>
          <ParLabel kind="A" />
          <ParList items={projectInfo.actions} />
        </div>
        <div>
          <ParLabel kind="R" />
          <ParList items={projectInfo.results} />
        </div>
        {projectInfo.visuals?.map((v) => <Viz key={v.title} v={v} />)}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {projectInfo.techStack.split(", ").map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="text-xs font-normal"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      {projectInfo.urlList && projectInfo.urlList.length > 0 && (
        <CardFooter className="relative z-10 flex-wrap gap-2">
          {projectInfo.urlList.map((link) => (
            <Button key={link.name} variant="outline" size="sm" asChild>
              {link.href.startsWith("/") ? (
                <Link href={link.href}>{link.name}</Link>
              ) : (
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.name}
                  <ExternalLink className="ml-1.5 h-3 w-3" />
                </a>
              )}
            </Button>
          ))}
        </CardFooter>
      )}
    </Card>
  );
}

export default ProjectCard;
