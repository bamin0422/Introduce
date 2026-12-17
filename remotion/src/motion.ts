import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FPS } from "./theme";

const out = Easing.out(Easing.cubic);

/** at초부터 dur초 동안 0 → 1로 올라가는 값 */
export const useReveal = (atSec: number, durSec = 0.5) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [atSec * FPS, (atSec + durSec) * FPS], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: out,
  });
};

/** 영상 앞뒤를 0.3초씩 흐려 반복 재생 때 끊김을 줄인다 */
export const useLoopFade = (durationFrames: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, 8, durationFrames - 10, durationFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};
