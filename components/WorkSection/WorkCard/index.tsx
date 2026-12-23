import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@web/components/ui/card";
import { Badge } from "@web/components/ui/badge";
import Diagram from "../Diagrams";
import { Rich } from "@web/components/ui/rich";
import { WorkInfo } from "../types";
import Reveal from "@web/components/motion/Reveal";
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
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl font-bold tracking-tight">{detail.title}</CardTitle>
                    <p className="text-[13px] text-muted-foreground">{detail.result}</p>
                  </CardHeader>
                  <CardContent className="space-y-7">
                    {detail.preview && detail.detailLink && (
                      <Link href={detail.detailLink.href} className="block overflow-hidden rounded-xl border border-border">
                        <img src={detail.preview.src} alt={detail.preview.alt} width={800} height={450} loading="lazy" className="aspect-video w-full object-cover" />
                      </Link>
                    )}
                    {detail.sections.map((sec) => (
                      <section key={sec.heading} className="border-t border-border pt-7">
                        <h4 className="mb-3 text-[15px] font-bold leading-snug tracking-tight text-foreground">{sec.heading}</h4>
                        {/* 문단 사이는 한 줄을 띄우고 첫 줄은 한 글자 들여씁니다 */}
                        <div className="max-w-[46rem] space-y-[1.85em] text-sm leading-[1.85] text-muted-foreground">
                          {sec.paragraphs.map((text) => (
                            <p key={text} className="indent-[1em]">
                              <Rich text={text} />
                            </p>
                          ))}
                        </div>
                        {sec.diagram && (
                          <div className="mt-5">
                            <Diagram name={sec.diagram} />
                          </div>
                        )}
                      </section>
                    ))}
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
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default WorkCard;
