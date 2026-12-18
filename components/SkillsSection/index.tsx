import Reveal from "@web/components/motion/Reveal";
import { skills } from "@web/data/resume";

/** 기술 스택은 맨 아래에 둔다 */
export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <Reveal>
        <h2 className="section-title">Tech Stack</h2>
        <dl className="divide-y divide-border border-y border-border">
          {skills.map((s) => (
            <div key={s.label} className="grid gap-1 py-3 text-sm sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold text-foreground">{s.label}</dt>
              <dd className="text-muted-foreground">{s.items}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
