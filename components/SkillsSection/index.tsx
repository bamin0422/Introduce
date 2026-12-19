import Reveal from "@web/components/motion/Reveal";
import { skillAxes } from "@web/data/resume";

/** 기술은 쓰는 도구 목록이 아니라 세 축으로, 무엇을 어떻게 하는지 먼저 보인다. */
export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">Skills</h2>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {skillAxes.map((axis) => (
          <Reveal key={axis.label} className="h-full">
            <div className="glass flex h-full flex-col gap-4 rounded-[var(--radius)] p-6">
              <h3 className="text-lg font-bold tracking-tight text-foreground">{axis.label}</h3>
              <ul className="space-y-2">
                {axis.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-4 text-[13px] leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-border pt-3 text-xs leading-relaxed text-primary">{axis.tools}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
