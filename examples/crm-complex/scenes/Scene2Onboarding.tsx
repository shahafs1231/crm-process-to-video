/**
 * Complex Scene 2 — אונבורדינג ותקלה (Onboarding + Week-2 Incident)
 * Steps 3–4: parallel service setup → Maya's email → case auto-elevated
 *
 * Timeline (10s = 300 frames @ 30fps):
 *   f=0    Two-column: Service Work Agent + Service Operations Agent
 *   f=60   Relationship agent (prospect → active client)
 *   f=120  Maya's email
 *   f=160  Case intake agent: classification
 *   f=220  Case elevated: high priority, linked to work order
 */
import React from "react";
import { Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AgentCard } from "../../components/AgentCard";
import { DataField } from "../../components/DataField";
import { EventEmit } from "../../components/EventEmit";
import { SceneLayout } from "../../components/SceneLayout";
import { theme } from "../../theme";

interface Props { durationInFrames: number; }

export const Scene2Onboarding: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const workProgress  = spring({ frame,                           fps, config: { damping: 12, stiffness: 220 } });
  const opsProgress   = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 12, stiffness: 220 } });
  const relProgress   = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 12, stiffness: 220 } });
  const emailProgress = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 12, stiffness: 220 } });
  const caseProgress  = spring({ frame: Math.max(0, frame - 160), fps, config: { damping: 12, stiffness: 220 } });
  const elevProgress  = spring({ frame: Math.max(0, frame - 220), fps, config: { damping: 12, stiffness: 220 } });

  const snapTargets = [
    { frame: 0,   x: 750, y: 430 },
    { frame: 60,  x: 960, y: 570 },
    { frame: 120, x: 960, y: 660 },
    { frame: 160, x: 960, y: 730 },
    { frame: 220, x: 960, y: 840 },
  ];

  const captions = [
    { frame: 0,   text: "אונבורדינג: שני סוכנים במקביל" },
    { frame: 60,  text: "מעבר מ-prospect ל-לקוח פעיל" },
    { frame: 120, text: 'מייה: "כלי הייבוא קורס ב-2,000 איש"' },
    { frame: 220, text: "עדיפות גבוהה — מקושרת לאבן דרך פעילה" },
  ];

  return (
    <SceneLayout
      sceneNumber={2}
      title="אונבורדינג ותקלה"
      totalFrames={durationInFrames}
      fadeOutFrames={10}
      snapTargets={snapTargets}
      captions={captions}
    >
      <div style={{ fontSize: 15, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 3 }}>
        Steps 3–4: Service Setup → Week-2 Incident
      </div>
      <div style={{ fontSize: 12, color: theme.color.textSecondary, marginBottom: 10 }}>
        Parallel onboarding · Case auto-elevated · SLA triggered
      </div>

      {/* Two-column: Work + Ops */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
        <div style={{ background: theme.color.bgPrimary, border: `0.5px solid ${theme.color.borderTertiary}`, borderRadius: theme.radius.lg, padding: "10px 12px", opacity: workProgress, transform: `translateX(${(1 - workProgress) * -18}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "2px 7px", fontSize: 10, fontWeight: 600 }}>Sub-Agent</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: theme.color.textPrimary }}>Service work agent</span>
          </div>
          <div style={{ background: theme.color.bgSecondary, borderRadius: 6, padding: "6px 8px" }}>
            <DataField field="type"   value="crm_implementation" startFrame={8} />
            <DataField field="status" value="scheduled"          startFrame={16} />
            <div style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.color.textSecondary, marginTop: 4, lineHeight: 1.6 }}>
              <span style={{ color: theme.color.textInfo }}>milestones:</span><br />
              <span style={{ color: theme.color.textSuccess }}>  Wk1: Discovery · Wk2-4: Config</span><br />
              <span style={{ color: theme.color.textSuccess }}>  Wk5-6: UAT · Wk7: Go-live</span>
            </div>
          </div>
        </div>

        <div style={{ background: theme.color.bgPrimary, border: `0.5px solid ${theme.color.borderTertiary}`, borderRadius: theme.radius.lg, padding: "10px 12px", opacity: opsProgress, transform: `translateX(${(1 - opsProgress) * 18}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "2px 7px", fontSize: 10, fontWeight: 600 }}>Sub-Agent</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: theme.color.textPrimary }}>Service operations agent</span>
          </div>
          <div style={{ background: theme.color.bgSecondary, borderRadius: 6, padding: "6px 8px" }}>
            <DataField field="response_time"       value="4 hours"  startFrame={12} />
            <DataField field="resolution_target"   value="48 hours" startFrame={20} />
            <DataField field="critical"            value="1hr / 8hr"  startFrame={28} />
            <DataField field="high"                value="4hr / 24hr" startFrame={36} />
          </div>
        </div>
      </div>

      {/* Relationship agent */}
      {frame >= 60 && (
        <div style={{ opacity: relProgress, transform: `translateY(${(1 - relProgress) * 16}px)` }}>
          <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Relationship agent" startFrame={60}>
            Transitions TechStart: <strong>prospect cadence → active client cadence</strong>
            <EventEmit label="event: service_engagement.started" startFrame={90} />
          </AgentCard>
        </div>
      )}

      {/* Maya's email */}
      {frame >= 120 && (
        <div style={{
          opacity: emailProgress,
          transform: `translateY(${(1 - emailProgress) * 14}px)`,
          background: theme.color.bgSecondary,
          borderRadius: theme.radius.lg,
          padding: "10px 14px",
          marginBottom: 10,
          display: "flex", alignItems: "flex-start", gap: 10,
          border: `0.5px solid ${theme.color.borderWarning}`,
        }}>
          <div style={{ width: 26, height: 26, borderRadius: "50%", background: theme.color.bgTertiary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: theme.color.textSecondary, flexShrink: 0 }}>M</div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: theme.color.textSecondary, marginBottom: 2 }}>Email — Maya Cohen (TechStart) · Week 2</div>
            <div style={{ fontSize: 12, color: theme.color.textPrimary, lineHeight: 1.5 }}>
              "כלי הייבוא קורס על רשימת אנשי הקשר. יש לנו <strong>3,200 אנשי קשר</strong> והוא נכשל בשורה ~2,000. <strong>זה חוסם את אבן הדרך שלנו.</strong>"
            </div>
          </div>
        </div>
      )}

      {/* Case intake */}
      {frame >= 160 && (
        <div style={{ opacity: caseProgress, transform: `translateY(${(1 - caseProgress) * 14}px)` }}>
          <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Case intake agent" startFrame={160}>
            <div style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "6px 10px", marginTop: 4 }}>
              <DataField field="classification" value="technical_issue"              startFrame={168} />
              <DataField field="component"      value="data_migration / import_tool" startFrame={176} />
              <DataField field="urgency"        value='"blocking", "milestone"'       startFrame={184} />
            </div>
          </AgentCard>
        </div>
      )}

      {/* Case elevated */}
      {frame >= 220 && (
        <div style={{
          opacity: elevProgress,
          transform: `translateY(${(1 - elevProgress) * 14}px)`,
          background: theme.color.bgDanger,
          border: `1.5px solid #F09595`,
          borderRadius: theme.radius.lg,
          padding: "10px 14px",
          fontSize: 12,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ background: "#FCEBEB", color: "#A32D2D", borderRadius: theme.radius.md, padding: "2px 8px", fontSize: 10, fontWeight: 600 }}>Auto-elevated</span>
            <span style={{ fontWeight: 600, color: theme.color.textPrimary }}>Case g8h2...j456 → HIGH priority</span>
          </div>
          <div style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.color.textSecondary, lineHeight: 1.7 }}>
            <span style={{ color: theme.color.textInfo }}>sla_deadline:</span> <span style={{ color: theme.color.textSuccess }}>24 hours</span><br />
            <span style={{ color: theme.color.textInfo }}>linked_work_order:</span> <span style={{ color: theme.color.textSuccess }}>e4a9...f312</span>
          </div>
          <EventEmit label="event: case.created { priority: high }" startFrame={230} />
        </div>
      )}

      <Audio src={staticFile("audio/complex/scene2.wav")} />
    </SceneLayout>
  );
};
