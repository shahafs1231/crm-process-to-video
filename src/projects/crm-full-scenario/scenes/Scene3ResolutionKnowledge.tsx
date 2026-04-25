/**
 * Scene 3 — פתרון ויצירת ידע אוטומטית (Case Resolution + Auto-Knowledge)
 * HTML step 5: knowledge_search → no result → resolve → Knowledge Agent generates article
 */
import React from "react";
import { Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AgentCard } from "../../../components/AgentCard";
import { DataField } from "../../../components/DataField";
import { EventEmit } from "../../../components/EventEmit";
import { SceneLayout } from "../../../components/SceneLayout";
import { theme } from "../../../theme";

interface Props { durationInFrames: number; }

export const Scene3ResolutionKnowledge: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const investProgress  = spring({ frame,                            fps, config: { damping: 12, stiffness: 220 } });
  const resolveProgress = spring({ frame: Math.max(0, frame - 150), fps, config: { damping: 12, stiffness: 220 } });
  const knowledgeProgress = spring({ frame: Math.max(0, frame - 320), fps, config: { damping: 12, stiffness: 220 } });

  const snapTargets = [
    { frame: 0,   x: 960, y: 430 },
    { frame: 150, x: 960, y: 600 },
    { frame: 320, x: 960, y: 800 },
  ];

  const captions = [
    { frame: 0,   text: "אין כתבה — תקלה חדשה" },
    { frame: 150, text: "batch_size = 500 → 3,200 אנשי קשר נטענו" },
    { frame: 320, text: "סוכן הידע יוצר כתבה אוטומטית" },
  ];

  return (
    <SceneLayout
      sceneNumber={3}
      title="פתרון ויצירת ידע"
      totalFrames={durationInFrames}
      fadeOutFrames={10}
      snapTargets={snapTargets}
      captions={captions}
    >
      <div style={{ fontSize: 15, fontWeight: 600, color: theme.color.textPrimary, marginBottom: 3 }}>
        Step 5: Case Resolution → Auto-Knowledge
      </div>
      <div style={{ fontSize: 12, color: theme.color.textSecondary, marginBottom: 10 }}>
        knowledge_search · pattern analysis · article auto-generation
      </div>

      {/* Investigation */}
      <div style={{ opacity: investProgress, transform: `translateY(${(1 - investProgress) * 16}px)` }}>
        <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Case resolution agent" startFrame={0}>
          <div style={{ marginTop: 4 }}>
            Invokes <code style={{ fontFamily: theme.fontMono, fontSize: 11, background: theme.color.bgSecondary, padding: "1px 5px", borderRadius: 4 }}>knowledge_search</code> for "import tool crash row 2000".
          </div>
          <div style={{ background: theme.color.bgDanger, borderRadius: theme.radius.md, padding: "6px 10px", marginTop: 6, fontSize: 11, color: theme.color.textDanger, fontWeight: 600 }}>
            ✗ No matching knowledge article found · This is a new issue
          </div>
          <div style={{ marginTop: 8, fontSize: 12, color: theme.color.textPrimary }}>
            Invokes <code style={{ fontFamily: theme.fontMono, fontSize: 11, background: theme.color.bgSecondary, padding: "1px 5px", borderRadius: 4 }}>analyze_error_pattern</code>:
            the 2,000-row threshold suggests a <strong>batch size limit</strong>.
          </div>
        </AgentCard>
      </div>

      {/* Resolution */}
      {frame >= 150 && (
        <div style={{
          opacity: resolveProgress,
          transform: `translateY(${(1 - resolveProgress) * 16}px)`,
          background: theme.color.bgSuccess,
          border: `1.5px solid ${theme.color.borderSuccess}`,
          borderRadius: theme.radius.lg,
          padding: "10px 14px",
          marginBottom: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ background: theme.color.bgSuccess, color: theme.color.textSuccess, borderRadius: theme.radius.md, padding: "2px 8px", fontSize: 10, fontWeight: 600, border: `0.5px solid ${theme.color.borderSuccess}` }}>Resolved</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.color.textPrimary }}>batch_size = 500 → full import succeeded</span>
          </div>
          <div style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "6px 10px", marginTop: 4 }}>
            <DataField field="status"               value="resolved"      startFrame={158} />
            <DataField field="resolution_summary"   value='"Set batch_size=500. All 3,200 contacts imported."' startFrame={170} />
            <DataField field="resolution_time"      value="3.2 hours (within 24hr SLA)" startFrame={184} />
          </div>
          <EventEmit label="event: case.resolved { case_id: g8h2...j456 }" startFrame={200} />
        </div>
      )}

      {/* Knowledge agent */}
      {frame >= 320 && (
        <div style={{ opacity: knowledgeProgress, transform: `translateY(${(1 - knowledgeProgress) * 16}px)` }}>
          <AgentCard badge="sub" badgeLabel="Sub-Agent" name="Knowledge agent" startFrame={320}>
            Subscribed to <code style={{ fontFamily: theme.fontMono, fontSize: 11, background: theme.color.bgSecondary, padding: "1px 5px", borderRadius: 4 }}>case.resolved</code> with no prior article. <strong>Auto-generates new article:</strong>
            <div style={{ background: theme.color.bgSecondary, borderRadius: theme.radius.md, padding: "6px 10px", marginTop: 6 }}>
              <DataField field="article_id" value="k2m4...n789"                                    startFrame={330} />
              <DataField field="title"      value='"Import tool crash on large contact lists"'     startFrame={342} />
              <DataField field="solution"   value='"batch_size=500 for lists > 1500 rows"'         startFrame={354} />
              <DataField field="linked_case" value="g8h2...j456"                                   startFrame={366} />
            </div>
          </AgentCard>
        </div>
      )}

      <Audio src={staticFile("audio/crm-full-scenario/scene3.wav")} />
    </SceneLayout>
  );
};
