import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@web/components/ui/card";
import { Badge } from "@web/components/ui/badge";
import { ParList } from "@web/components/ui/par";
import { WorkInfo } from "../types";
import Reveal from "@web/components/motion/Reveal";
import TiltCard from "@web/components/motion/TiltCard";
import DaouLogo from "@web/components/DaouLogo";

export interface Props {
  workInfo: WorkInfo;
}

export function WorkCard({ workInfo }: Props) {
  return (
    <div className="space-y-8">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
          <h3 className="font-display text-xl tracking-tight">{workInfo.role}</h3>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {workInfo.role === "Frontend Developer" && (
              <span className="glass glass-pill inline-flex items-center px-2.5 py-1">
                <DaouLogo size="sm" />
              </span>
            )}
            <span>{workInfo.title}</span>
            <span>·</span>
            <span>
              {workInfo.startDate} — {workInfo.endDate}
            </span>
          </div>
        </div>
      </Reveal>

      <div className="timeline space-y-4">
        {workInfo.details.map((detail) => (
          <Reveal key={detail.id} className="timeline-item">
            <div id={detail.id} className="scroll-mt-24">
              <TiltCard>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl font-bold tracking-tight">{detail.title}</CardTitle>
                    <p className="text-[13px] text-muted-foreground">{detail.result}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {detail.preview && detail.detailLink && (
                      <Link href={detail.detailLink.href} className="block overflow-hidden rounded-xl border border-border">
                        <img src={detail.preview.src} alt={detail.preview.alt} width={800} height={450} loading="lazy" className="aspect-video w-full object-cover" />
                      </Link>
                    )}
                    <ul className="space-y-2">
                      {detail.bullets.map((b) => (
                        <li
                          key={b.text}
                          className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                        >
                          {b.text}
                          {b.subs && <ParList items={b.subs} />}
                        </li>
                      ))}
                    </ul>
                    {detail.images && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {detail.images.map((img) => (
                          <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="w-full rounded-xl border border-border object-cover" />
                        ))}
                      </div>
                    )}
                    {detail.detailLink && (
                      <Link href={detail.detailLink.href} className="inline-block text-sm font-semibold text-primary hover:underline">
                        {detail.detailLink.label} →
                      </Link>
                    )}
                  </CardContent>
                  <CardFooter className="flex-wrap gap-1.5">
                    {detail.stack.split(", ").map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs font-normal">
                        {tech}
                      </Badge>
                    ))}
                  </CardFooter>
                </Card>
              </TiltCard>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default WorkCard;
