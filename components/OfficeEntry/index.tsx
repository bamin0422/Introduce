import Link from "next/link";
import Reveal from "@web/components/motion/Reveal";
import { OFFICE_VIDEO_POSTER } from "@web/data/office";

/** About me 바로 아래에서 /office로 넘어가는 진입 카드 */
export default function OfficeEntry() {
  return (
    <Reveal className="-mt-16">
      <Link
        href="/office"
        className="glass group grid overflow-hidden rounded-[var(--radius)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
      >
        <img
          src={OFFICE_VIDEO_POSTER}
          alt="쿠리만쥬 오피스 소개 영상의 정지 화면"
          width={1280}
          height={720}
          loading="lazy"
          className="aspect-video h-full w-full object-cover"
        />
        <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
          <p className="text-xs font-semibold text-primary">Orca 업무 봇 팀</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground">쿠리만쥬 오피스</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            역할이 다른 봇 일곱이 일을 나눠 맡는 AI Workflow를 영상과 사례로 볼 수 있습니다.
          </p>
          <span className="mt-1 inline-flex w-fit items-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-[#2272eb]">
            쿠리만쥬 오피스 보기 →
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
