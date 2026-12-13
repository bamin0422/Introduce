"use client";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import { skillStages } from "@web/data/skills";
import {
  FLOW_FPS,
  FLOW_HEIGHT,
  FLOW_WIDTH,
  FlowComposition,
  flowDuration,
} from "./FlowComposition";

/** Remotion 번들은 영상이 필요한 화면에서만 내려받는다 */
const Player = dynamic(() => import("@remotion/player").then((m) => m.Player), {
  ssr: false,
  loading: () => <div style={{ aspectRatio: `${FLOW_WIDTH} / ${FLOW_HEIGHT}` }} className="w-full" />,
});

export default function SkillFlow({ highlight = null }: { highlight?: number | null }) {
  const inputProps = useMemo(() => ({ stages: skillStages, highlight }), [highlight]);
  return (
    <div className="glass overflow-hidden rounded-[var(--radius)]" role="img" aria-label="등록, 개발, 리뷰, 배포, 검수, 보고 순서로 스킬이 이어지는 흐름 애니메이션">
      <Player
        component={FlowComposition}
        inputProps={inputProps}
        durationInFrames={flowDuration(skillStages.length)}
        compositionWidth={FLOW_WIDTH}
        compositionHeight={FLOW_HEIGHT}
        fps={FLOW_FPS}
        loop
        autoPlay
        acknowledgeRemotionLicense
        style={{ width: "100%" }}
      />
    </div>
  );
}
