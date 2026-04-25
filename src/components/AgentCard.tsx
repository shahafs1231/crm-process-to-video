import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme, BadgeVariant, badgeStyle } from "../theme";

interface AgentCardProps {
  badge: BadgeVariant;
  badgeLabel: string;
  name: string;
  children: React.ReactNode;
  /** Frame at which this card should start its entrance animation */
  startFrame?: number;
  /** Optional left-border accent color */
  accentColor?: string;
  style?: React.CSSProperties;
}

export const AgentCard: React.FC<AgentCardProps> = ({
  badge,
  badgeLabel,
  name,
  children,
  startFrame = 0,
  accentColor,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const progress = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 220 } });

  return (
    <div
      style={{
        background: theme.color.bgPrimary,
        border: `0.5px solid ${theme.color.borderTertiary}`,
        borderLeft: accentColor ? `3px solid ${accentColor}` : `0.5px solid ${theme.color.borderTertiary}`,
        borderRadius: theme.radius.lg,
        padding: "12px 16px",
        marginBottom: 10,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 24}px)`,
        fontFamily: theme.fontSans,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span style={badgeStyle(badge)}>{badgeLabel}</span>
        <span style={{ fontSize: 14, fontWeight: 600, color: theme.color.textPrimary }}>{name}</span>
      </div>
      <div style={{ fontSize: 13, color: theme.color.textSecondary, lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  );
};
