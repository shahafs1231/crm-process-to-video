import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

interface SkillBadgeProps {
  label: string;
  startFrame?: number;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ label, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const scale = spring({ frame: localFrame, fps, config: { damping: 10, stiffness: 300, mass: 0.5 } });

  return (
    <span
      style={{
        display: "inline-block",
        background: theme.color.bgSkill,
        color: theme.color.textSkill,
        border: "none",
        borderRadius: theme.radius.md,
        padding: "2px 10px",
        fontSize: 12,
        fontWeight: 600,
        fontFamily: theme.fontSans,
        transform: `scale(${scale})`,
        marginRight: 6,
        marginBottom: 4,
      }}
    >
      {label}
    </span>
  );
};
