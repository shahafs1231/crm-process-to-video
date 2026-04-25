/**
 * Complex Scene 3 — פתרון, ידע ואבולוציה (Resolution + Schema + Conflict)
 * Steps 5–6–7: case resolved → knowledge article → schema evolved → conflict mediated
 *
 * Timeline (10s = 300 frames @ 30fps):
 *   f=0    Case resolution: knowledge_search → no result → batch fix
 *   f=70   Knowledge agent auto-generates article
 *   f=120  Schema proposal: affected_component field
 *   f=170  Super Agent AUTO-APPROVE → migrate_schema
 *   f=220  Conflict: two agents with different enum needs
 *   f=260  Resolution: hierarchical two-level taxonomy
 */
import React from "react";
import { Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AgentCard } from "../../components/AgentCard";
import { DataField } from "../../components/DataField";
import { EventEmit } from "../../components/EventEmit";
import { SceneLayout } from "../../components/SceneLayout";
import { theme } from "../../theme";

interface Props { durationInFrames: number; }

export const Scene3Resolution: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const knowledgeProgress = spring({ frame: Math.max(0, frame - 70),  fps, config: { damping: 12, stiffness: 220 } });
  const schemaProgress    = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 12, stiffness: 220 } });
  const approveProgress   = spring({ frame: Math.max(0, frame - 170), fps, config: { damping: 12, stiffness: 220 } });
  const conflictProgress  = spring({ frame: Math.max(0, frame - 220), fps, config: { damping: 12, stiffness: 220 } });
  const resolveProgress   = spring({ frame: Math.max(0, frame - 260), fps, config: { damping: 12, stiffness: 220 } });

  const snapTargets = [
    { frame: 0,   x: 960, y: 400 },
    { frame: 70,  x: 960, y: 550 },
    { frame: 120, x: 960, y: 650 },
    { frame: 220, x: 750, y: 780 },
    { frame: 260, x: 960, y: 880 },
  ];

  const captions = [
    { frame: 0,   text: "ידע קיים? אין. בעיה חדשה לחלוטין" },
    { frame: 70,  text: "מאמר ידע נוצר אוטומטית" },
    { frame: 120, text: "הצעת schema: שדה affected_component" },
    { frame: 220, text: "קונפליקט: שני סוכנים, שתי דרישות שונות" },
    { frame: 260, text: "פתרון: היררכיה בשתי רמות" },
  ];

  return (
    <SceneLayout
      sceneNumber={3}
      title="פתרון, ידע ואבולוציה"
      totalFrames={durationInFrames}
      fadeOutFrames={10}
      snapTargets={snapTargets}
      captions={captions}
    >
      <div style={{ fontSize: 15, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 3 }}>
        Steps 5–6–7: Resolution → Knowledge → Schema Evolution → Conflict
      </div>
      <div style={{ fontSize: 12, color: theme.color.textSecondary, marginBottom: 10 }}>
        No knowledge found · New article created · Schema auto-approved · Conflict mediated
      </div>

      {/* Case resolution */}
      <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Case resolution agent" startFrame={0}>
        <code style={{ fontFamily: theme.fontMono, fontSize: 11, background: theme.color.bgSecondary, padding: "1px 5px", borderRadius: 4 }}>knowledge_search</code> → <strong style={{ color: theme.color.textDanger }}>no result</strong> · New issue.
        <br />
        <code style={{ fontFamily: theme.fontMono, fontSize: 11, background: theme.color.bgSecondary, padding: "1px 5px", borderRadius: 4 }}>analyze_error_pattern</code> → <strong>batch size limit at row 2,000</strong>
        <div style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "6px 10px", marginTop: 6 }}>
          <DataField field="fix"             value="batch_size = 500"                  startFrame={20} />
          <DataField field="result"          value="3,200 contacts imported ✓"         startFrame={30} />
          <DataField field="status"          value="resolved"                          startFrame={40} />
          <DataField field="resolution_time" value="3.2 hours (within 24hr SLA)"       startFrame={50} />
        </div>
        <EventEmit label="event: case.resolved { case_id: g8h2...j456 }" startFrame={60} />
      </AgentCard>

      {/* Knowledge agent */}
      {frame >= 70 && (
        <div style={{ opacity: knowledgeProgress, transform: `translateY(${(1 - knowledgeProgress) * 16}px)` }}>
          <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Knowledge agent" startFrame={70} accentColor={theme.color.borderInfo}>
            Auto-generates article from resolved case:
            <div style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "6px 10px", marginTop: 6 }}>
              <DataField field="title"    value='"Import tool crash on large contact lists"' startFrame={78} />
              <DataField field="solution" value='"Set batch_size=500 for lists > 1500 rows"' startFrame={90} />
            </div>
          </AgentCard>
        </div>
      )}

      {/* Schema proposal */}
      {frame >= 120 && (
        <div style={{
          opacity: schemaProgress,
          transform: `translateY(${(1 - schemaProgress) * 14}px)`,
          background: "#EEEDFE",
          border: "3px solid #534AB7",
          borderLeft: "3px solid #534AB7",
          borderRadius: theme.radius.lg,
          padding: "10px 14px",
          marginBottom: 8,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ background: "#EEEDFE", color: "#534AB7", borderRadius: theme.radius.md, padding: "2px 8px", fontSize: 10, fontWeight: 600 }}>Schema proposal</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: theme.color.textPrimary }}>Case entity · new field</span>
          </div>
          <div style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.color.textSecondary, lineHeight: 1.7 }}>
            <span style={{ color: theme.color.textInfo }}>field_name:</span> <span style={{ color: "#534AB7", fontWeight: 700 }}>affected_component</span><br />
            <span style={{ color: theme.color.textInfo }}>field_type:</span> <span style={{ color: theme.color.textSuccess }}>Enum (agent-managed)</span><br />
            <span style={{ color: theme.color.textInfo }}>rationale:</span> <span style={{ color: theme.color.textSuccess }}>"Enable component-level reporting"</span>
          </div>
        </div>
      )}

      {/* Super Agent approves + migrate */}
      {frame >= 170 && (
        <div style={{ opacity: approveProgress, transform: `translateY(${(1 - approveProgress) * 14}px)` }}>
          <AgentCard badge="super" badgeLabel="Super Agent" name="Schema governance" startFrame={170} accentColor={theme.color.borderWarning}>
            Additive change · non-breaking · <strong style={{ color: theme.color.textSuccess }}>AUTO-APPROVE</strong>
            <EventEmit label="event: schema.evolved { entity: Case, field: affected_component }" startFrame={190} />
          </AgentCard>
        </div>
      )}

      {/* Conflict */}
      {frame >= 220 && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8, opacity: conflictProgress, transform: `translateY(${(1 - conflictProgress) * 14}px)` }}>
            <div style={{ background: theme.color.bgPrimary, border: `3px solid ${theme.color.borderInfo}`, borderRadius: theme.radius.lg, padding: "8px 12px" }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: theme.color.textInfo, marginBottom: 4 }}>Case Resolution Agent wants</div>
              <div style={{ fontFamily: theme.fontMono, fontSize: 10, color: theme.color.textSecondary }}>import.contacts · import.deals<br />api.rest · api.webhook · ui.forms</div>
            </div>
            <div style={{ background: theme.color.bgPrimary, border: `3px solid ${theme.color.borderSuccess}`, borderRadius: theme.radius.lg, padding: "8px 12px" }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: theme.color.textSuccess, marginBottom: 4 }}>Reporting Agent wants</div>
              <div style={{ fontFamily: theme.fontMono, fontSize: 10, color: theme.color.textSecondary }}>import · api · ui<br />integrations · other</div>
            </div>
          </div>

          {/* Resolution */}
          {frame >= 260 && (
            <div style={{
              opacity: resolveProgress,
              transform: `translateY(${(1 - resolveProgress) * 12}px)`,
              background: theme.color.bgSuccess,
              border: `1.5px solid ${theme.color.borderSuccess}`,
              borderRadius: theme.radius.lg,
              padding: "10px 14px",
              fontSize: 12,
            }}>
              <div style={{ fontWeight: 600, color: theme.color.textSuccess, marginBottom: 4 }}>✓ Resolved: two-level taxonomy</div>
              <div style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.color.textSecondary, lineHeight: 1.7 }}>
                <span style={{ color: theme.color.textInfo }}>component_category:</span> <span style={{ color: theme.color.textSuccess }}>Enum [import, api, ui, integrations]</span><br />
                <span style={{ color: theme.color.textInfo }}>component_detail:</span> <span style={{ color: theme.color.textSuccess }}>Enum [import.contacts, api.rest, ...]</span>
              </div>
            </div>
          )}
        </>
      )}

      <Audio src={staticFile("audio/complex/scene3.wav")} />
    </SceneLayout>
  );
};
