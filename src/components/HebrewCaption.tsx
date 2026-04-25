/**
 * Big bold Hebrew caption overlay rendered at the bottom of the canvas.
 * Receives an array of { frame, text } entries — auto-switches to the latest active one.
 * Each caption fades in + slides up on transition.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";

export interface CaptionEntry {
  frame: number;
  text: string;
}

interface HebrewCaptionProps {
  captions: CaptionEntry[];
}

export const HebrewCaption: React.FC<HebrewCaptionProps> = ({ captions }) => {
  const frame = useCurrentFrame();

  if (captions.length === 0) return null;

  let activeIdx = 0;
  for (let i = 0; i < captions.length; i++) {
    if (frame >= captions[i].frame) activeIdx = i;
  }

  const { text, frame: startFrame } = captions[activeIdx];
  const localFrame = frame - startFrame;

  const fadeIn = interpolate(localFrame, [0, 7], [0, 1], { extrapolateRight: "clamp" });
  const slideY = interpolate(localFrame, [0, 7], [14, 0], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 56,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          direction: "rtl",
          fontSize: 46,
          fontWeight: 900,
          color: "#ffffff",
          textShadow: "0 2px 20px rgba(0,0,0,0.5)",
          background: "rgba(24,95,165,0.92)",
          padding: "14px 52px",
          borderRadius: 20,
          opacity: fadeIn,
          transform: `translateY(${slideY}px)`,
          fontFamily: theme.fontSans,
          letterSpacing: -0.5,
          whiteSpace: "nowrap",
          boxShadow: "0 4px 24px rgba(24,95,165,0.35)",
        }}
      >
        {text}
      </div>
    </div>
  );
};
