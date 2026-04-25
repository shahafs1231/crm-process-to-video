/**
 * Shared 1920×1080 canvas wrapper for every scene.
 *
 * Structure:
 *   <outer wrapper  position:relative  1920×1080>
 *     <content div  overflow:hidden  opacity>   ← scene content + panel
 *     <overlays div  position:absolute  inset:0> ← cursor + captions (NOT clipped)
 *
 * The AnimatedCursor and HebrewCaption are in the overlays div (a sibling of the
 * overflow:hidden content div), so they are never clipped by overflow:hidden.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { AnimatedCursor, SnapTarget } from "./AnimatedCursor";
import { CaptionEntry, HebrewCaption } from "./HebrewCaption";
import { theme } from "../theme";

interface SceneLayoutProps {
  children: React.ReactNode;
  sceneNumber: number;
  title: string;
  fadeInFrames?: number;
  totalFrames?: number;
  fadeOutFrames?: number;
  /** Cursor snap targets — canvas-absolute pixel coordinates */
  snapTargets?: SnapTarget[];
  /** Hebrew caption segments shown at the bottom of the canvas */
  captions?: CaptionEntry[];
}

export const SceneLayout: React.FC<SceneLayoutProps> = ({
  children,
  sceneNumber,
  title,
  fadeInFrames = 8,
  totalFrames,
  fadeOutFrames = 8,
  snapTargets,
  captions,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut =
    totalFrames !== undefined
      ? interpolate(frame, [totalFrames - fadeOutFrames, totalFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const opacity = fadeIn * fadeOut;

  return (
    // Outer wrapper — sets canvas dimensions, provides positioning context
    <div
      style={{
        width: 1920,
        height: 1080,
        position: "relative",
        fontFamily: theme.fontSans,
      }}
    >
      {/* ── Content layer (overflow:hidden clips scene content to canvas) ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: theme.color.bgTertiary,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity,
          overflow: "hidden",
        }}
      >
        {/* Scene counter badge — top-left */}
        <div
          style={{
            position: "absolute",
            top: 36,
            left: 56,
            background: theme.color.bgInfo,
            color: theme.color.textInfo,
            border: `1px solid ${theme.color.borderInfo}`,
            borderRadius: theme.radius.lg,
            padding: "6px 18px",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {sceneNumber} / 4 — {title}
        </div>

        {/* Abra IT branding — top-right */}
        <div
          style={{
            position: "absolute",
            top: 36,
            right: 56,
            fontSize: 13,
            fontWeight: 700,
            color: theme.color.textSecondary,
            letterSpacing: 1,
          }}
        >
          ABRA IT · Agentic CRM
        </div>

        {/* Browser chrome frame */}
        <div
          style={{
            width: 760,
            background: theme.color.bgPrimary,
            borderRadius: 16,
            border: `0.5px solid ${theme.color.borderTertiary}`,
            boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
            overflow: "hidden",
          }}
        >
          {/* Traffic lights + URL bar */}
          <div
            style={{
              background: theme.color.bgSecondary,
              padding: "10px 16px",
              display: "flex",
              alignItems: "center",
              gap: 6,
              borderBottom: `0.5px solid ${theme.color.borderTertiary}`,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FEBC2E" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }} />
            <div
              style={{
                flex: 1,
                marginLeft: 12,
                background: theme.color.bgTertiary,
                borderRadius: 6,
                padding: "3px 10px",
                fontSize: 11,
                color: theme.color.textSecondary,
              }}
            >
              abra-it.com · Agentic CRM
            </div>
          </div>

          {/* Scene content */}
          <div style={{ padding: "20px 24px", maxHeight: 820, overflowY: "hidden" }}>
            {children}
          </div>
        </div>
      </div>

      {/* ── Overlay layer — sibling of content, NOT inside overflow:hidden ── */}
      {/* Cursor and captions render here and are never clipped                */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity,
        }}
      >
        {snapTargets && snapTargets.length > 0 && (
          <AnimatedCursor targets={snapTargets} />
        )}

        {captions && captions.length > 0 && (
          <HebrewCaption captions={captions} />
        )}
      </div>
    </div>
  );
};
