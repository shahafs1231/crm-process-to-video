import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";

interface CountUpProps {
  from?: number;
  to: number;
  startFrame?: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
}

export const CountUp: React.FC<CountUpProps> = ({
  from = 0,
  to,
  startFrame = 0,
  durationFrames = 30,
  prefix = "",
  suffix = "",
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);
  const value = Math.round(
    interpolate(localFrame, [0, durationFrames], [from, to], { extrapolateRight: "clamp" })
  );

  return (
    <span
      style={{
        fontWeight: 600,
        color: theme.color.textPrimary,
        fontFamily: theme.fontSans,
        ...style,
      }}
    >
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};
