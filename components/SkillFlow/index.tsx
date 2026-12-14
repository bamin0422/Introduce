"use client";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { FLOW_FPS, FlowComposition, flowDuration, flowLayout, type FlowStep, type FlowVariant } from "./FlowComposition";

/** Remotion 번들은 영상이 필요한 화면에서만 내려받는다 */
const Player = dynamic(() => import("@remotion/player").then((m) => m.Player), { ssr: false });

const WIDTH_STEP = 8;

/** 컨테이너 폭을 컴포지션 폭으로 그대로 써서 화면이 좁아도 글자가 줄지 않게 한다 */
export default function SkillFlow({ steps, label, variant = "step" }: { steps: FlowStep[]; label: string; variant?: FlowVariant }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setWidth(Math.floor(el.clientWidth / WIDTH_STEP) * WIDTH_STEP);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inputProps = useMemo(() => ({ steps, width, variant }), [steps, width, variant]);
  const height = width > 0 ? flowLayout(width, steps.length, variant).height : 0;

  return (
    <div ref={box} className="glass w-full max-w-full overflow-hidden rounded-[var(--radius)]" role="img" aria-label={label}>
      {width > 0 ? (
        <Player
          component={FlowComposition}
          inputProps={inputProps}
          durationInFrames={flowDuration(steps.length)}
          compositionWidth={width}
          compositionHeight={height}
          fps={FLOW_FPS}
          loop
          autoPlay
          acknowledgeRemotionLicense
          style={{ width: "100%", height }}
        />
      ) : (
        <div style={{ height: 160 }} />
      )}
    </div>
  );
}
