import { Composition } from "remotion";
import { FlowVideo, type FlowScene } from "./flow";
import { Office } from "./Office";
import { cveScene, requestScene, reviewScene, sentryScene } from "./scenes";
import { FPS, H, W } from "./theme";

const flows: [string, FlowScene][] = [
  ["kmo-request", requestScene],
  ["kmo-sentry", sentryScene],
  ["kmo-cve", cveScene],
  ["kmo-review", reviewScene],
];

export const Root = () => (
  <>
    <Composition id="kmo-office" component={Office} durationInFrames={Math.round(7.5 * FPS)} fps={FPS} width={W} height={H} />
    {flows.map(([id, scene]) => (
      <Composition
        key={id}
        id={id}
        component={() => <FlowVideo scene={scene} />}
        durationInFrames={scene.seconds * FPS}
        fps={FPS}
        width={W}
        height={H}
      />
    ))}
  </>
);
