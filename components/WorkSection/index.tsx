import WorkCard from "./WorkCard";
import { resumeData } from "@web/data/resume";

export function WorkSection() {
  return (
    <section id="work" className="scroll-mt-24">
      <h2 className="section-title">경력 상세</h2>
      <div className="space-y-16">
        {resumeData.experience.map((experience) => (
          <WorkCard key={experience.position} experience={experience} />
        ))}
      </div>
    </section>
  );
}

export default WorkSection;
