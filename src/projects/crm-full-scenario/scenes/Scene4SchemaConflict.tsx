/**
 * Scene 4 — אבולוציית סכמה ופתרון התנגשות (Schema Evolution + Conflict Resolution)
 * HTML steps 6–7: schema proposal → auto-approve → conflict between two agents → hierarchical resolution
 */
import React from "react";
import { Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AgentCard } from "../../../components/AgentCard";
import { DataField } from "../../../components/DataField";
import { EventEmit } from "../../../components/EventEmit";
import { SceneLayout } from "../../../components/SceneLayout";
import { theme } from "../../../theme";

interface Props { durationInFrames: number; }

export const Scene4SchemaConflict: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const proposalProgress  = spring({ frame,                            fps, config: { damping: 12, stiffness: 220 } });
  const approveProgress   = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 12, stiffness: 220 } });
  const conflictProgress  = spring({ frame: Math.max(0, frame - 280), fps, config: { damping: 12, stiffness: 220 } });
  const resolveProgress   = spring({ frame: Math.max(0, frame - 480), fps, config: { damping: 12, stiffness: 220 } });

  const snapTargets = [
    { frame: 0,   x: 960, y: 400 },
    { frame: 120, x: 960, y: 530 },
    { frame: 280, x: 960, y: 700 },
    { frame: 480, x: 960, y: 870 },
  ];

  const captions = [
    { frame: 0,   text: "הצעת שינוי סכמה — שדה חדש" },
    { frame: 120, text: "Super Agent מאשר אוטומטית — שינוי תוסף" },
    { frame: 280, text: "התנגשות: שני סוכנים, שתי דרישות" },
    { frame: 480, text: "פתרון היררכי דו-שכבתי" },
  ];

  return (
    <SceneLayout
      sceneNumber={4}
      title="אבולוציית סכמה ופתרון התנגשות"
      totalFrames={durationInFrames}
      fadeOutFrames={10}
      snapTargets={snapTargets}
      captions={captions}
    >
      <div style={{ fontSize: 15, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 3 }}>
        Steps 6–7: Schema Evolution + Conflict Resolution
      </div>
      <div style={{ fontSize: 12, color: theme.color.textSecondary, marginBottom: 10 }}>
        schema proposal · auto-approve · conflict mediation
      </div>

      {/* Schema proposal */}
      <div style={{
        opacity: proposalProgress,
        transform: `translateY(${(1 - proposalProgress) * 16}px)`,
        background: theme.color.bgPrimary,
        border: `0.5px solid ${theme.color.borderTertiary}`,
        borderLeft: `3px solid #534AB7`,
        borderRadius: theme.radius.lg,
        padding: "10px 14px",
        marginBottom: 8,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "2px 7px", fontSize: 10, fontWeight: 600 }}>Sub-Agent</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: theme.color.textPrimary }}>Case resolution agent</span>
          <span style={{ background: "#EEEDFE", color: "#534AB7", borderRadius: theme.radius.md, padding: "2px 7px", fontSize: 10, fontWeight: 600, marginRight: "auto" }}>Schema proposal</span>
        </div>
        <div style={{ fontSize: 11, color: theme.color.textPrimary, marginBottom: 6, lineHeight: 1.5 }}>
          Detected data gap — Case has no <code style={{ fontFamily: theme.fontMono, background: theme.color.bgSecondary, padding: "1px 4px", borderRadius: 3 }}>affected_component</code> field.
        </div>
        <div style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "6px 10px" }}>
          <DataField field="proposal"   value="add_field"           startFrame={10} />
          <DataField field="entity"     value="Case"                startFrame={20} />
          <DataField field="field_name" value="affected_component"  startFrame={30} />
          <DataField field="field_type" value="Enum (agent-managed)" startFrame={40} />
        </div>
        <EventEmit label="schema_proposal → Super Agent" startFrame={56} />
      </div>

      {/* Super Agent approval */}
      {frame >= 120 && (
        <div style={{
          opacity: approveProgress,
          transform: `translateY(${(1 - approveProgress) * 14}px)`,
          background: theme.color.bgWarning,
          border: `0.5px solid ${theme.color.borderWarning}`,
          borderRadius: theme.radius.lg,
          padding: "8px 12px",
          marginBottom: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <span style={{ background: theme.color.bgWarning, color: theme.color.textWarning, borderRadius: theme.radius.md, padding: "2px 7px", fontSize: 10, fontWeight: 600, border: `0.5px solid ${theme.color.borderWarning}` }}>Super Agent</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: theme.color.textPrimary }}>Schema governance · </span>
            <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "2px 7px", fontSize: 10, fontWeight: 700 }}>AUTO-APPROVE</span>
          </div>
          <div style={{ fontSize: 11, color: theme.color.textSecondary, lineHeight: 1.6 }}>
            Additive change · 4 affected agents · No human review needed
          </div>
        </div>
      )}

      {/* Conflict */}
      {frame >= 280 && (
        <div style={{ opacity: conflictProgress, transform: `translateY(${(1 - conflictProgress) * 16}px)` }}>
          <div style={{
            background: theme.color.bgDanger,
            border: `1.5px solid #F09595`,
            borderRadius: theme.radius.lg,
            padding: "8px 12px",
            marginBottom: 8,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ background: theme.color.bgDanger, color: theme.color.textDanger, borderRadius: theme.radius.md, padding: "2px 8px", fontSize: 10, fontWeight: 600 }}>Conflict</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: theme.color.textPrimary }}>Two agents disagree on enum granularity</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
            <div style={{ background: theme.color.bgPrimary, border: `0.5px solid ${theme.color.borderTertiary}`, borderLeft: `3px solid #185FA5`, borderRadius: theme.radius.lg, padding: "8px 10px" }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 4 }}>
                <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "1px 6px", fontSize: 9, fontWeight: 600, marginLeft: 4 }}>Sub</span>
                Case resolution agent
              </div>
              <div style={{ fontSize: 10, color: theme.color.textSecondary, marginBottom: 4 }}>Wants granular enum:</div>
              <code style={{ fontFamily: theme.fontMono, fontSize: 10, color: theme.color.textInfo, lineHeight: 1.5, display: "block" }}>
                ["import_tool", "import_contacts",<br />"api_rest", "api_webhook",<br />"ui_forms", "integrations_email"...]
              </code>
            </div>
            <div style={{ background: theme.color.bgPrimary, border: `0.5px solid ${theme.color.borderTertiary}`, borderLeft: `3px solid #3B6D11`, borderRadius: theme.radius.lg, padding: "8px 10px" }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 4 }}>
                <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "1px 6px", fontSize: 9, fontWeight: 600, marginLeft: 4 }}>Sub</span>
                Reporting agent
              </div>
              <div style={{ fontSize: 10, color: theme.color.textSecondary, marginBottom: 4 }}>Wants high-level enum:</div>
              <code style={{ fontFamily: theme.fontMono, fontSize: 10, color: theme.color.textSuccess, lineHeight: 1.5, display: "block" }}>
                ["import", "api", "ui",<br />"integrations", "other"]
              </code>
            </div>
          </div>
        </div>
      )}

      {/* Hierarchical resolution */}
      {frame >= 480 && (
        <div style={{
          opacity: resolveProgress,
          transform: `translateY(${(1 - resolveProgress) * 16}px)`,
          background: theme.color.bgSuccess,
          border: `1.5px solid ${theme.color.borderSuccess}`,
          borderRadius: theme.radius.lg,
          padding: "8px 12px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "2px 8px", fontSize: 10, fontWeight: 600, border: `0.5px solid ${theme.color.borderSuccess}` }}>Resolved</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: theme.color.textPrimary }}>Two-level hierarchical taxonomy</span>
          </div>
          <div style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "6px 10px", marginTop: 4 }}>
            <DataField field="component_category" value='Enum ["import","api","ui","integrations"]'         startFrame={490} />
            <DataField field="component_detail"   value='Enum ["import.contacts","api.rest"...]'             startFrame={500} />
          </div>
          <div style={{ fontSize: 10, color: theme.color.textSecondary, marginTop: 4, lineHeight: 1.5 }}>
            Reporting reads <strong>category</strong> · Case Resolution writes <strong>detail</strong>
          </div>
        </div>
      )}

      <Audio src={staticFile("audio/crm-full-scenario/scene4.wav")} />
    </SceneLayout>
  );
};
