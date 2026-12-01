import Reveal from "@web/components/motion/Reveal";
import { resumeData } from "@web/data/resume";

/** 수상 이력과 논문을 날짜와 함께 한 줄씩 나열한다 */
export default function AwardsSection() {
  return (
    <section id="awards" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">Awards &amp; Publications</h2>
      </Reveal>
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <h3 className="mb-4 text-sm font-semibold text-muted-foreground">수상</h3>
          <ul className="divide-y divide-border/60 border-y border-border/60">
            {resumeData.awards.map((a) => (
              <li key={a.title} className="py-4">
                <p className="font-semibold">
                  {a.prize} · <span className="font-normal">{a.title}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {a.issuer} · {a.date}
                  {a.note ? ` · ${a.note}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="mb-4 text-sm font-semibold text-muted-foreground">논문</h3>
          <ul className="divide-y divide-border/60 border-y border-border/60">
            {resumeData.publications.map((p) => (
              <li key={p.title} className="py-4">
                <p>{p.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.date}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
