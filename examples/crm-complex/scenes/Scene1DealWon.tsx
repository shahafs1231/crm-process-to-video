/**
 * Complex Scene 1 — סגירת העסקה (Deal Won + Cross-Domain Handoff)
 * Steps 1–2: opportunity.won → order.created → Sales→Service handoff
 *
 * Timeline (8s = 240 frames @ 30fps):
 *   f=0    Opportunity agent: stage→closed_won, amount ₪82K
 *   f=50   Order agent slides in
 *   f=100  Handoff visual: Sales → Super Agent → Service
 *   f=150  Service Domain Agent activated
 */
import React from "react";
import { Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AgentCard } from "../../components/AgentCard";
import { CountUp } from "../../components/CountUp";
import { DataField } from "../../components/DataField";
import { EventEmit } from "../../components/EventEmit";
import { SceneLayout } from "../../components/SceneLayout";
import { theme } from "../../theme";

interface Props { durationInFrames: number; }

export const Scene1DealWon: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const orderProgress   = spring({ frame: Math.max(0, frame - 50),  fps, config: { damping: 12, stiffness: 220 } });
  const handoffProgress = spring({ frame: Math.max(0, frame - 100), fps, config: { damping: 12, stiffness: 220 } });
  const serviceProgress = spring({ frame: Math.max(0, frame - 150), fps, config: { damping: 12, stiffness: 220 } });

  const snapTargets = [
    { frame: 0,   x: 960, y: 420 },
    { frame: 50,  x: 960, y: 560 },
    { frame: 100, x: 960, y: 680 },
    { frame: 150, x: 960, y: 800 },
  ];

  const captions = [
    { frame: 0,   text: "העסקה נסגרה — ₪82,000" },
    { frame: 50,  text: "הזמנת מכירה נוצרת אוטומטית" },
    { frame: 100, text: "מעבר קריטי: Sales → Service" },
    { frame: 150, text: "סוכן השירות מופעל" },
  ];

  return (
    <SceneLayout
      sceneNumber={1}
      title="סגירת העסקה"
      totalFrames={durationInFrames}
      fadeOutFrames={10}
      snapTargets={snapTargets}
      captions={captions}
    >
      <div style={{ fontSize: 15, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 3 }}>
        Steps 1–2: Deal Won → Cross-Domain Handoff
      </div>
      <div style={{ fontSize: 12, color: theme.color.textSecondary, marginBottom: 12 }}>
        opportunity.won propagates · Sales → Service transition
      </div>

      {/* Opportunity agent */}
      <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Opportunity agent" startFrame={0}>
        <div style={{ marginTop: 4, background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "8px 10px" }}>
          <DataField field="stage"        value="closed_won"                       startFrame={8} />
          <DataField field="actual_close" value="2026-03-26"                       startFrame={16} />
          <DataField field="close_reason" value='"Competitive pricing + local support"' startFrame={24} />
          <div style={{ fontFamily: theme.fontMono, fontSize: 12, lineHeight: 1.7, marginTop: 2 }}>
            <span style={{ color: theme.color.textInfo }}>amount:</span>{" "}
            <span style={{ color: theme.color.textSuccess, fontWeight: 700 }}>
              ₪<CountUp to={82000} startFrame={10} durationFrames={22} />
            </span>
          </div>
        </div>
        <EventEmit label="event: opportunity.won { amount: 82000 }" startFrame={38} />
      </AgentCard>

      {/* Order agent */}
      {frame >= 50 && (
        <div style={{ opacity: orderProgress, transform: `translateY(${(1 - orderProgress) * 20}px)` }}>
          <div style={{ textAlign: "center", color: theme.color.textSecondary, margin: "2px 0" }}>↓</div>
          <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Order agent" startFrame={50}>
            <div style={{ marginTop: 4, background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "8px 10px" }}>
              <DataField field="order_id"   value="d7f3...a201"           startFrame={58} />
              <DataField field="account_id" value="b8e2...d471 (TechStart)" startFrame={66} />
              <DataField field="total"      value="₪82,000"               startFrame={74} />
              <DataField field="status"     value="confirmed"             startFrame={82} />
            </div>
            <EventEmit label="event: order.created { order_id: d7f3...a201 }" startFrame={90} />
          </AgentCard>
        </div>
      )}

      {/* Handoff visual */}
      {frame >= 100 && (
        <div style={{
          opacity: handoffProgress,
          transform: `translateY(${(1 - handoffProgress) * 16}px)`,
          background: theme.color.bgWarning,
          border: `0.5px solid ${theme.color.borderWarning}`,
          borderRadius: theme.radius.lg,
          padding: "10px 14px",
          marginBottom: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <span style={{ background: theme.color.bgInfo, color: theme.color.textInfo, padding: "5px 14px", borderRadius: theme.radius.md, fontSize: 13, fontWeight: 600 }}>
              Sales domain
            </span>
            <span style={{ fontSize: 18, color: theme.color.textSecondary }}>→</span>
            <span style={{ background: theme.color.bgWarning, color: theme.color.textWarning, padding: "5px 14px", borderRadius: theme.radius.md, fontSize: 13, fontWeight: 600 }}>
              Super Agent mediates
            </span>
            <span style={{ fontSize: 18, color: theme.color.textSecondary }}>→</span>
            <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, padding: "5px 14px", borderRadius: theme.radius.md, fontSize: 13, fontWeight: 600 }}>
              Service domain
            </span>
          </div>
        </div>
      )}

      {/* Service Domain Agent */}
      {frame >= 150 && (
        <div style={{ opacity: serviceProgress, transform: `translateY(${(1 - serviceProgress) * 16}px)` }}>
          <AgentCard badge="primary" badgeLabel="Primary Agent" name="Service domain agent" startFrame={150}>
            Receives <code style={{ fontFamily: theme.fontMono, fontSize: 11, background: theme.color.bgSecondary, padding: "1px 5px", borderRadius: 4 }}>initiate_onboarding</code> command.
            Dispatches to Service Work Agent + Service Operations Agent.
          </AgentCard>
        </div>
      )}

      <Audio src={staticFile("audio/complex/scene1.wav")} />
    </SceneLayout>
  );
};
