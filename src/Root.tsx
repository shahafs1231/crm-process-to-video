/**
 * Remotion root — registers all video compositions.
 *
 * Each composition belongs to ONE project under `src/projects/<slug>/`.
 * When the skill builds a new video, it appends a new <Composition> here.
 */
import React from "react";
import { Composition } from "remotion";
import { CRMFullScenario, CRMFullScenarioProps } from "./projects/crm-full-scenario/Composition";

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;

function secToFrames(sec: number): number {
  return Math.ceil(sec * FPS);
}

/** Loads scene durations (seconds) from per-project audio/durations.json. */
function loadDurations<N extends number>(slug: string, fallback: number[]): number[] {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const data = require(`../public/audio/${slug}/durations.json`) as number[];
    if (Array.isArray(data) && data.length === fallback.length) {
      return data.map(secToFrames);
    }
  } catch {
    // durations.json not yet generated — fall through
  }
  return fallback.map(secToFrames);
}

export const RemotionRoot: React.FC = () => {
  // ── Project: crm-full-scenario ──
  const fullDurations = loadDurations("crm-full-scenario", [16, 21, 17, 22, 20]) as [
    number, number, number, number, number,
  ];
  const fullTotal = fullDurations.reduce((a, b) => a + b, 0);
  const fullProps: CRMFullScenarioProps = { sceneDurations: fullDurations, musicVolume: 0.55 };

  return (
    <>
      <Composition
        id="CRMFullScenario"
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        component={CRMFullScenario as any}
        durationInFrames={fullTotal}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={fullProps}
      />
    </>
  );
};
