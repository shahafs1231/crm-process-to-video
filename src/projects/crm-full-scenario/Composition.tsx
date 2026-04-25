import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { Scene1DealClose }            from "./scenes/Scene1DealClose";
import { Scene2OnboardingIncident }   from "./scenes/Scene2OnboardingIncident";
import { Scene3ResolutionKnowledge }  from "./scenes/Scene3ResolutionKnowledge";
import { Scene4SchemaConflict }       from "./scenes/Scene4SchemaConflict";
import { Scene5FeedbackSummary }      from "./scenes/Scene5FeedbackSummary";

export interface CRMFullScenarioProps {
  sceneDurations: [number, number, number, number, number];
  musicVolume?: number;
  hasMusicTrack?: boolean;
}

export const CRMFullScenario: React.FC<CRMFullScenarioProps> = ({
  sceneDurations,
  musicVolume = 0.55,
  hasMusicTrack = false,
}) => {
  const [s1, s2, s3, s4, s5] = sceneDurations;
  const off2 = s1;
  const off3 = s1 + s2;
  const off4 = s1 + s2 + s3;
  const off5 = s1 + s2 + s3 + s4;

  return (
    <>
      {hasMusicTrack && (
        <Audio src={staticFile("music/background.mp3")} volume={musicVolume} loop />
      )}
      <Sequence from={0}    durationInFrames={s1}><Scene1DealClose            durationInFrames={s1} /></Sequence>
      <Sequence from={off2} durationInFrames={s2}><Scene2OnboardingIncident   durationInFrames={s2} /></Sequence>
      <Sequence from={off3} durationInFrames={s3}><Scene3ResolutionKnowledge  durationInFrames={s3} /></Sequence>
      <Sequence from={off4} durationInFrames={s4}><Scene4SchemaConflict       durationInFrames={s4} /></Sequence>
      <Sequence from={off5} durationInFrames={s5}><Scene5FeedbackSummary      durationInFrames={s5} /></Sequence>
    </>
  );
};
