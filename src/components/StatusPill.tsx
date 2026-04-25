import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

interface StatusPillProps {
  /** Frame at which the "qualified" transition begins */
  transitionFrame: number;
}

export const StatusPill: React.FC<StatusPillProps> = ({ transitionFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - transitionFrame);
  const t = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 260 } });

  // Interpolate background from info-blue to success-green
  const r = Math.round(interpolate(t, [0, 1], [0xe6, 0xea]));
  const g = Math.round(interpolate(t, [0, 1], [0xf1, 0xf3]));
  const b = Math.round(interpolate(t, [0, 1], [0xfb, 0xde]));
  const bg = `rgb(${r},${g},${b})`;

  const textR = Math.round(interpolate(t, [0, 1], [0x18, 0x3b]));
  const textG = Math.round(interpolate(t, [0, 1], [0x5f, 0x6d]));
  const textB = Math.round(interpolate(t, [0, 1], [0xa5, 0x11]));
  const textColor = `rgb(${textR},${textG},${textB})`;

  const label = t > 0.5 ? "qualified ✓" : "new";

  return (
    <span
      style={{
        display: "inline-block",
        background: bg,
        color: textColor,
        borderRadius: theme.radius.md,
        padding: "2px 10px",
        fontSize: 12,
        fontWeight: 600,
        fontFamily: theme.fontSans,
        transition: "none",
      }}
    >
      {label}
    </span>
  );
};
