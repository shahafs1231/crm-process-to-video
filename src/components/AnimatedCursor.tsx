/**
 * Snap-to-target cursor.
 * Receives an array of { frame, x, y } targets (canvas-absolute coordinates).
 * When a new target becomes active the cursor springs to it with high stiffness —
 * creating a sharp "snap" feel rather than a slow tween.
 * A ripple ring fires on each snap.
 */
import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface SnapTarget {
  /** Frame at which this target becomes active */
  frame: number;
  x: number;
  y: number;
}

interface AnimatedCursorProps {
  targets: SnapTarget[];
}

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({ targets }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (targets.length === 0) return null;

  // Find the most recent active target
  let activeIdx = 0;
  for (let i = 0; i < targets.length; i++) {
    if (frame >= targets[i].frame) activeIdx = i;
  }

  const active = targets[activeIdx];
  const prev = targets[Math.max(0, activeIdx - 1)];
  const localFrame = frame - active.frame;

  // High-stiffness spring = fast snap to new position
  const t = spring({
    frame: localFrame,
    fps,
    from: 0,
    to: 1,
    config: { stiffness: 420, damping: 30, mass: 0.6 },
  });

  const x = activeIdx === 0 ? active.x : prev.x + (active.x - prev.x) * t;
  const y = activeIdx === 0 ? active.y : prev.y + (active.y - prev.y) * t;

  // Ripple ring: fires on every snap (first 18 frames after target activates)
  const rippleT = spring({
    frame: localFrame,
    fps,
    from: 0,
    to: 1,
    config: { stiffness: 280, damping: 9, mass: 0.5 },
  });
  const rippleOpacity = Math.max(0, 1 - localFrame / 18);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      {/* Snap ripple ring */}
      <div
        style={{
          position: "absolute",
          left: -22,
          top: -22,
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "2px solid rgba(24,95,165,0.55)",
          transform: `scale(${0.3 + rippleT * 1.4})`,
          opacity: rippleOpacity,
        }}
      />
      {/* Arrow cursor */}
      <svg
        width="22"
        height="26"
        viewBox="0 0 22 26"
        fill="none"
        style={{ filter: "drop-shadow(1px 2px 4px rgba(0,0,0,0.45))" }}
      >
        <path
          d="M3 2L3 21L8 16L12 25L14.5 24L10.5 15H17L3 2Z"
          fill="white"
          stroke="#1a1a1a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
