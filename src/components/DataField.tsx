import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";

interface DataFieldProps {
  field: string;
  value: string;
  startFrame?: number;
}

export const DataField: React.FC<DataFieldProps> = ({ field, value, startFrame = 0 }) => {
  const frame = useCurrentFrame();

  const localFrame = Math.max(0, frame - startFrame);
  // Reveal value character-by-character over 20 frames
  const charsVisible = Math.floor(interpolate(localFrame, [0, 20], [0, value.length], { extrapolateRight: "clamp" }));
  const displayValue = value.slice(0, charsVisible);

  const lineOpacity = interpolate(localFrame, [0, 8], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        fontFamily: theme.fontMono,
        fontSize: 12,
        lineHeight: 1.7,
        opacity: lineOpacity,
        color: theme.color.textSecondary,
      }}
    >
      <span style={{ color: theme.color.textInfo }}>{field}:</span>{" "}
      <span style={{ color: theme.color.textSuccess }}>{displayValue}</span>
    </div>
  );
};
