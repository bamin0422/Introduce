import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@web/components/ui/card";
import { Badge } from "@web/components/ui/badge";
import { Rich } from "@web/components/ui/rich";
import DaouLogo from "@web/components/DaouLogo";
import type { CareerSection, Experience } from "@web/data/resume";
import Diagram from "../Diagrams";

interface Props {
  experience: Experience;
}

/** 그림과 그 아래 링크. 링크가 있으면 그림을 눌러도 같은 곳으로 이동한다. */
function SectionMedia({ image, link }: Pick<CareerSection, "image" | "link">) {
  const isInternal = link?.href.startsWith("/");
  const picture = image && (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className="h-auto w-full rounded-xl border border-border"
    />
  );
  if (!link) return picture ? <div className="mt-5 max-w-xl">{picture}</div> : null;

  const body = (
    <>
      {picture}
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:underline">
        {link.label}
        {isInternal ? " →" : <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
      </span>
    </>
  );
  return isInternal ? (
    <Link href={link.href} className="group mt-5 block max-w-xl">
      {body}
    </Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="group mt-5 block max-w-xl">
      {body}
    </a>
  );
}

export function WorkCard({ experience }: Props) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
        <h3 className="font-display text-xl tracking-tight">
          {experience.company} {experience.position}
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {experience.position === "Frontend Developer" && (
            <span className="glass glass-pill inline-flex items-center px-2.5 py-1">
              <DaouLogo size="sm" />
            </span>
          )}
          <span>{experience.period}</span>
        </div>
      </div>

      <div className="timeline space-y-4">
        {experience.items.map((item) => (
          <div key={item.id} id={item.id} className="timeline-item scroll-mt-24">
            <Card>
              <CardHeader className="pb-6">
                <CardTitle className="text-xl font-bold leading-snug tracking-tight">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-7">
                {item.sections.map((sec) => (
                  <section key={sec.heading} id={sec.id} className="scroll-mt-20 border-t border-border pt-7">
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
                    {sec.closing && (
                      <p className="mt-6 max-w-[46rem] indent-[1em] text-sm leading-[1.85] text-muted-foreground">{sec.closing}</p>
                    )}
                    <SectionMedia image={sec.image} link={sec.link} />
                  </section>
                ))}
              </CardContent>
              <CardFooter className="flex-wrap gap-1.5">
                {item.stack.split(", ").map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs font-normal">
                    {tech}
                  </Badge>
                ))}
              </CardFooter>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkCard;
