import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { Scene1DealWon }   from "./scenes/complex/Scene1DealWon";
import { Scene2Onboarding } from "./scenes/complex/Scene2Onboarding";
import { Scene3Resolution } from "./scenes/complex/Scene3Resolution";
import { Scene4Feedback }   from "./scenes/complex/Scene4Feedback";

export interface CRMVideoComplexProps {
  sceneDurations: [number, number, number, number];
  musicVolume?: number;
  hasMusicTrack?: boolean;
}

export const CRMVideoComplex: React.FC<CRMVideoComplexProps> = ({
  sceneDurations,
  musicVolume = 0.55,
  hasMusicTrack = false,
}) => {
  const [s1, s2, s3, s4] = sceneDurations;
  const offset2 = s1;
  const offset3 = s1 + s2;
  const offset4 = s1 + s2 + s3;

  return (
    <>
      {hasMusicTrack && (
        <Audio src={staticFile("music/background.mp3")} volume={musicVolume} loop />
      )}
      <Sequence from={0}       durationInFrames={s1}><Scene1DealWon    durationInFrames={s1} /></Sequence>
      <Sequence from={offset2} durationInFrames={s2}><Scene2Onboarding durationInFrames={s2} /></Sequence>
      <Sequence from={offset3} durationInFrames={s3}><Scene3Resolution durationInFrames={s3} /></Sequence>
      <Sequence from={offset4} durationInFrames={s4}><Scene4Feedback   durationInFrames={s4} /></Sequence>
    </>
  );
};
