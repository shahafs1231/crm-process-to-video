import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

interface EventEmitProps {
  label: string;
  startFrame?: number;
}

export const EventEmit: React.FC<EventEmitProps> = ({ label, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const progress = spring({ frame: localFrame, fps, config: { damping: 11, stiffness: 260 } });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        background: theme.color.bgWarning,
        color: theme.color.textWarning,
        padding: "3px 10px",
        borderRadius: theme.radius.md,
        fontSize: 11,
        fontWeight: 600,
        marginTop: 8,
        fontFamily: theme.fontSans,
        opacity: progress,
        transform: `translateX(${(1 - progress) * -16}px)`,
      }}
    >
      → {label}
    </div>
  );
};
