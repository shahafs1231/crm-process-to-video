/**
 * Scene 5 — לולאת משוב, CSAT וסיכום (Feedback Loop + CSAT + Summary)
 * HTML steps 8–10: insight → parallel updates → CSAT → health score → summary
 */
import React from "react";
import { Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AgentCard } from "../../../components/AgentCard";
import { CountUp } from "../../../components/CountUp";
import { EventEmit } from "../../../components/EventEmit";
import { SceneLayout } from "../../../components/SceneLayout";
import { theme } from "../../../theme";

interface Props { durationInFrames: number; }

export const Scene5FeedbackSummary: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const parallelProgress = spring({ frame: Math.max(0, frame - 130), fps, config: { damping: 12, stiffness: 220 } });
  const csatProgress     = spring({ frame: Math.max(0, frame - 280), fps, config: { damping: 12, stiffness: 220 } });
  const healthProgress   = spring({ frame: Math.max(0, frame - 380), fps, config: { damping: 12, stiffness: 220 } });
  const summaryProgress  = spring({ frame: Math.max(0, frame - 470), fps, config: { damping: 18, stiffness: 120 } });

  const snapTargets = [
    { frame: 0,   x: 960, y: 400 },
    { frame: 130, x: 750, y: 580 },
    { frame: 280, x: 960, y: 700 },
    { frame: 380, x: 960, y: 800 },
    { frame: 470, x: 960, y: 920 },
  ];

  const captions = [
    { frame: 0,   text: "3 מתוך 4 לקוחות — אותה בעיה" },
    { frame: 130, text: "השירות והמכירות מתעדכנים אוטומטית" },
    { frame: 280, text: "מייה: 4/5 · 'תגובה מהירה'" },
    { frame: 470, text: "4 דומיינים · 12 סוכנים · 0 פעולות ידניות" },
  ];

  return (
    <SceneLayout
      sceneNumber={5}
      title="לולאת משוב, CSAT וסיכום"
      totalFrames={durationInFrames}
      fadeOutFrames={12}
      snapTargets={snapTargets}
      captions={captions}
    >
      <div style={{ fontSize: 15, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 3 }}>
        Steps 8–10: Self-Learning Loop → Satisfaction → Summary
      </div>
      <div style={{ fontSize: 12, color: theme.color.textSecondary, marginBottom: 10 }}>
        Service insight reaches Sales · System learns from its own operations
      </div>

      {/* Reporting agent insight */}
      <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Reporting agent" startFrame={0}>
        Detects pattern across recent cases: <strong>3 / 4 new clients hit the import batch-size issue in Week 2.</strong>
        <br />This is a <strong>sales enablement insight</strong> — onboarding must pre-configure batch sizes.
        <EventEmit label="event: insight.detected { confidence: 0.85 }" startFrame={70} />
      </AgentCard>

      {/* Parallel updates */}
      {frame >= 130 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10, opacity: parallelProgress, transform: `translateY(${(1 - parallelProgress) * 16}px)` }}>
          <div style={{ background: theme.color.bgPrimary, border: `0.5px solid ${theme.color.borderTertiary}`, borderLeft: `3px solid ${theme.color.borderSuccess}`, borderRadius: theme.radius.lg, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: theme.color.textSuccess, marginBottom: 6 }}>Service Work Agent</div>
            <div style={{ fontSize: 11, color: theme.color.textSecondary, lineHeight: 1.6 }}>
              Updates <strong>Week 1 Discovery</strong> checklist:<br />
              ✓ Pre-configure import batch_size = 500
            </div>
          </div>
          <div style={{ background: theme.color.bgPrimary, border: `0.5px solid ${theme.color.borderTertiary}`, borderLeft: `3px solid ${theme.color.borderInfo}`, borderRadius: theme.radius.lg, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: theme.color.textInfo, marginBottom: 6 }}>Sales Strategy Agent</div>
            <div style={{ fontSize: 11, color: theme.color.textSecondary, lineHeight: 1.6 }}>
              Updates <strong>qualification checklist</strong>:<br />
              ✓ Ask about contact list size during discovery
            </div>
          </div>
        </div>
      )}

      {/* CSAT */}
      {frame >= 280 && (
        <div style={{
          opacity: csatProgress,
          transform: `translateY(${(1 - csatProgress) * 14}px)`,
          background: theme.color.bgSecondary,
          border: `0.5px solid ${theme.color.borderTertiary}`,
          borderRadius: theme.radius.lg,
          padding: "10px 14px",
          marginBottom: 10,
          display: "flex", alignItems: "center", gap: 16,
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, color: theme.color.textSecondary, marginBottom: 2 }}>CSAT</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: theme.color.textPrimary, lineHeight: 1 }}>
              <CountUp to={4} startFrame={282} durationFrames={10} /><span style={{ fontSize: 16, color: theme.color.textSecondary }}> / 5</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: theme.color.textSecondary, fontStyle: "italic", lineHeight: 1.5 }}>
            "Fast response. Would have been 5/5 if batch size was pre-configured."<br />
            <span style={{ color: theme.color.textSuccess, fontStyle: "normal", fontWeight: 600 }}>sentiment: positive-with-improvement-signal ✓</span>
          </div>
        </div>
      )}

      {/* Health score */}
      {frame >= 380 && (
        <div style={{ opacity: healthProgress, transform: `translateY(${(1 - healthProgress) * 14}px)` }}>
          <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Relationship agent" startFrame={380}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div>
                <div style={{ fontSize: 10, color: theme.color.textSecondary, marginBottom: 2 }}>Account health</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: theme.color.textSuccess }}>
                  <CountUp to={82} startFrame={382} durationFrames={14} />
                  <span style={{ fontSize: 14, color: theme.color.textSecondary, fontWeight: 400 }}> / 100</span>
                </div>
              </div>
              <div style={{ fontSize: 11, color: theme.color.textSecondary, lineHeight: 1.8 }}>
                +15 Deal closed on time &nbsp;·&nbsp; +10 Case within SLA<br />
                +8 CSAT 4/5 &nbsp;·&nbsp; −6 Blocking issue &nbsp;·&nbsp; −3 Improvement signal
              </div>
            </div>
          </AgentCard>
        </div>
      )}

      {/* Summary grid */}
      {frame >= 470 && (
        <div style={{
          opacity: summaryProgress,
          transform: `translateY(${(1 - summaryProgress) * 14}px)`,
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 6,
        }}>
          {[
            { label: "Domains",        value: 4  },
            { label: "Agents",         value: 12 },
            { label: "Events",         value: 11 },
            { label: "Schema changes", value: 2  },
            { label: "Conflicts",      value: 1  },
            { label: "Human actions",  value: 0  },
          ].map((stat) => (
            <div key={stat.label} style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "8px 6px", textAlign: "center" }}>
              <div style={{ fontSize: 9, color: theme.color.textSecondary, marginBottom: 2 }}>{stat.label}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: stat.label === "Human actions" ? theme.color.textSuccess : theme.color.textPrimary }}>
                <CountUp to={stat.value} startFrame={472} durationFrames={12} />
              </div>
            </div>
          ))}
        </div>
      )}

      <Audio src={staticFile("audio/crm-full-scenario/scene5.wav")} />
    </SceneLayout>
  );
};
