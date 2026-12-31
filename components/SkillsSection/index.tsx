import { Badge } from "@web/components/ui/badge";
import { resumeData } from "@web/data/resume";

/** 기술. 이력서와 같은 분류로 목록만 보여 준다. */
export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="section-title">기술</h2>
      <dl className="glass divide-y divide-border rounded-[var(--radius)] px-6">
        {resumeData.skillCategories.map((category) => (
          <div key={category.label} className="grid gap-3 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
            <dt className="text-sm font-bold text-foreground">{category.label}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {category.tools.map((tool) => (
                <Badge key={tool} variant="secondary" className="text-xs font-normal">
                  {tool}
                </Badge>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
