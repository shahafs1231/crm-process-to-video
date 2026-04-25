---
name: crm-process-to-video
description: Convert a stepped CRM-process HTML simulation into a Hebrew-narrated MP4 explainer video. Each step in the HTML becomes a bespoke React/Remotion scene (custom layout per scene, NOT fixed templates). Hebrew narration via Google Cloud TTS Chirp3-HD voices (LLM-based, most natural). Output is 1920×1080 @ 30fps. Trigger when the user has an `agentic-crm-*-scenario-simulation.html` (or similar stepped CRM flow) and wants a presentation video to explain the process.
---

# crm-process-to-video

A bespoke video generator for CRM-process explainer videos. Each scene is **custom-coded React/Remotion** that mirrors the HTML's content shape — not a template pick. Use this skill for CRM/agentic-process narratives where the visual storytelling needs to track the specific data, agents, and events in the HTML (different from the template-based `html-to-presale-video` skill).

## When to invoke

The user points to a stepped HTML simulation of a CRM process (lead capture, deal closing, onboarding, support, post-sale) and asks for a video. Common asks:
- "תבנה לי סרטון מהקובץ הזה"
- "create a video from this CRM process"
- "המשיך כמו שעשינו עם crm-complex"

## Architecture

```
~/.claude/skills/crm-process-to-video/
├── SKILL.md                    ← this file
├── package.json                ← Remotion 4 + ts-node + dotenv
├── tsconfig.json
├── tsconfig.node.json
├── remotion.config.ts
├── .env                        ← GOOGLE_TTS_API_KEY, GOOGLE_TTS_VOICE
├── generate-audio.ps1          ← wrapper: runs scripts/generate-audio.ts
├── render.ps1                  ← wrapper: remotion render
├── src/
│   ├── index.ts                ← registerRoot
│   ├── Root.tsx                ← registers all <Composition>s (skill edits this)
│   ├── theme.ts                ← shared design tokens
│   ├── components/             ← reusable building blocks (DO NOT modify)
│   │   ├── AgentCard.tsx
│   │   ├── AnimatedCursor.tsx
│   │   ├── CountUp.tsx
│   │   ├── DataField.tsx
│   │   ├── EventEmit.tsx
│   │   ├── HebrewCaption.tsx
│   │   ├── SceneLayout.tsx     ← provides cursor + caption overlays
│   │   ├── SkillBadge.tsx
│   │   └── StatusPill.tsx
│   ├── tts/
│   │   ├── googleTTS.ts        ← Google Cloud TTS (he-IL-Wavenet-B)
│   │   └── mockTTS.ts          ← silent fallback
│   └── projects/               ← per-video folders (skill creates these)
│       └── <slug>/
│           ├── Composition.tsx
│           ├── scripts.ts
│           └── scenes/
│               ├── Scene1*.tsx
│               ├── Scene2*.tsx
│               └── …
├── scripts/
│   └── generate-audio.ts       ← generic, takes --project=<slug>
├── public/
│   └── audio/<slug>/           ← generated WAVs + durations.json
├── examples/
│   └── crm-complex/            ← reference: scenes + scripts + Composition + durations
└── out/                        ← rendered MP4s
```

## First-time setup

End-users should run `setup.ps1` in the skill folder — it handles npm install, .env creation, and API key prompt automatically. Full instructions for new users live in [INSTALL.md](./INSTALL.md). [README.md](./README.md) is the high-level overview.

If invoked and `node_modules/` is missing, run `npm install` from the skill root.
If `.env`'s `GOOGLE_TTS_API_KEY` is empty, point the user at INSTALL.md or ask them to run `setup.ps1`.

## Workflow (per video)

### 1. Read the HTML

Open the HTML file the user pointed to. Look for the `steps` array, `.step-content`, `.step-dot`, or similar — extract for each step:
- Title + subtitle
- Body content: agent names, badges, data fields, status pills, narrative beats
- The implicit "what's happening" (lead created, deal won, case elevated, etc.)

### 2. Decide on a project slug + propose scene breakdown

The slug is a short kebab-case ID derived from the HTML topic (e.g. `crm-onboarding`, `support-case-flow`). Verify the slug isn't already taken under `src/projects/`.

CRM-process videos typically condense into **3–5 scenes** (we used 4 for crm-complex). Each scene runs ~15–25 seconds. Group HTML steps by narrative beat:
- Scene 1: trigger / opening event
- Scene 2: parallel activity / handoff
- Scene 3: complication or analysis
- Scene 4: resolution / outcome

Print a clean table showing the proposed mapping:
```
Scene 1: <Hebrew title>   ← steps 1–2 of HTML   (~15s)   "<one-line Hebrew narration>"
Scene 2: <Hebrew title>   ← steps 3–4           (~20s)   "..."
Scene 3: <Hebrew title>   ← steps 5–7           (~22s)   "..."
Scene 4: <Hebrew title>   ← steps 8–9           (~18s)   "..."
```

**Wait for user approval** before writing any code. The user may rename scenes, redistribute steps, shorten narration, etc.

### 3. Write the project files

Create `src/projects/<slug>/` with:

**`scripts.ts`** — Hebrew narration scripts:
```ts
export interface SceneScript {
  id: number;
  label: string;
  text: string;              // Hebrew narration — what the TTS will speak
  mockDurationSec: number;   // fallback if TTS unavailable
}

export const SCENE_SCRIPTS: SceneScript[] = [
  { id: 1, label: "...", text: "...", mockDurationSec: 18 },
  // ...
];
```

Each `text` should be 2–4 Hebrew sentences, ~15–25 seconds when spoken. Match the visuals on screen — narrate what's appearing.

**`scenes/SceneN<Name>.tsx`** — one TSX file per scene. Each scene component receives `{ durationInFrames }` and renders inside a `<SceneLayout>` with:
- `sceneNumber`, `title`, `totalFrames`
- `snapTargets`: array of `{ frame, x, y }` — drives the animated cursor
- `captions`: array of `{ frame, text }` — Hebrew captions burned in

Inside the scene, use the shared components (`AgentCard`, `DataField`, `EventEmit`, `CountUp`, `StatusPill`, etc.) to mirror the HTML content. Animate appearance with `spring()` keyed off `frame`. Reference `examples/crm-complex/scenes/Scene2Onboarding.tsx` as the canonical pattern.

End every scene with: `<Audio src={staticFile("audio/<slug>/sceneN.wav")} />`

**`Composition.tsx`** — top-level composition stitching scenes via `<Sequence>`:
```tsx
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { Scene1Foo } from "./scenes/Scene1Foo";
// ... import each scene

export interface <Pascal>Props {
  sceneDurations: number[];  // frames per scene
  musicVolume?: number;
  hasMusicTrack?: boolean;
}

export const <Pascal>: React.FC<<Pascal>Props> = ({ sceneDurations, musicVolume = 0.55, hasMusicTrack = false }) => {
  const offsets = sceneDurations.reduce<number[]>((acc, d, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + sceneDurations[i - 1]);
    return acc;
  }, []);

  return (
    <>
      {hasMusicTrack && <Audio src={staticFile("music/background.mp3")} volume={musicVolume} loop />}
      <Sequence from={offsets[0]} durationInFrames={sceneDurations[0]}><Scene1Foo durationInFrames={sceneDurations[0]} /></Sequence>
      {/* ... */}
    </>
  );
};
```

### 4. Register the composition in `src/Root.tsx`

Open `src/Root.tsx`. Inside the BEGIN/END auto-managed blocks, add:

**Import block:**
```tsx
import { <Pascal>, <Pascal>Props } from "./projects/<slug>/Composition";
```

**Composition block:**
```tsx
{(() => {
  const fallback = [18, 20, 22, 18];  // fallback seconds per scene
  const durations = loadDurations("<slug>", fallback);
  const total = durations.reduce((a, b) => a + b, 0);
  const props: <Pascal>Props = { sceneDurations: durations, musicVolume: 0.55 };
  return (
    <Composition
      id="<Pascal>"
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      component={<Pascal> as any}
      durationInFrames={total}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={props}
    />
  );
})()}
```

### 5. Generate audio

```powershell
cd "C:/Users/ShahafSaroya/.claude/skills/crm-process-to-video"
powershell -ExecutionPolicy Bypass -File generate-audio.ps1 -Project <slug>
```

This writes `public/audio/<slug>/scene{1..N}.wav` and `durations.json`. Takes ~30s for 4 scenes.

### 6. Render

```powershell
powershell -ExecutionPolicy Bypass -File render.ps1 -CompositionId <Pascal> -OutName <slug>
```

Output: `out/<slug>.mp4`. Takes 4–8 minutes for ~90 seconds of video on this machine.

### 7. Open and report

Open the MP4:
```powershell
Start-Process "out/<slug>.mp4"
```

Report: total duration, file size, output path. Offer to adjust narration / scene timing / animations and re-render — TTS audio is cached per-text, so unchanged scenes won't re-synthesize.

## Tips & gotchas

- **Slug naming**: kebab-case, lowercase, no spaces. `crm-complex`, `support-flow`, `onboarding-v2`.
- **Pascal name** (composition id): UpperCamelCase derived from slug. `crm-complex` → `CRMComplex`.
- **Scene timing**: each scene's `mockDurationSec` is the fallback. The actual rendered length comes from the TTS WAV (loaded via `durations.json`).
- **Snap targets** drive the animated cursor — pick coordinates that point at content the user should focus on as the narration mentions it.
- **Captions** are short Hebrew subtitles (3–8 words) timed to specific frames. They appear as overlays at the bottom.
- **RTL/Hebrew text**: theme already sets `direction: rtl` and `fontFamily` correctly. Use `<strong>` for emphasis.
- **Colors / status badges**: see `theme.ts` for available tokens (`bgSuccess`, `textInfo`, `borderWarning`, etc.). For danger/red, use `bgDanger` + hardcoded `#F09595` border (theme has no `borderDanger`).
- **SceneLayout overflow**: the layout splits content (overflow-hidden) and overlays (cursor + caption) into sibling layers, so animations that translate slightly off-bounds still show captions. Don't change this.

## Failure modes

- **`GOOGLE_TTS_API_KEY` missing or empty**: `googleTTS.ts` falls back to silent mock WAV; the video renders fine but is silent. Tell the user.
- **Cloud TTS API not enabled**: error mentions `texttospeech.googleapis.com` is not enabled. Print the URL from the error so the user can enable it.
- **API key restricted**: error says "Requests to this API … are blocked". User needs to remove restrictions or add Cloud TTS to allowed APIs in console.cloud.google.com.
- **Theme token not found** (e.g. `theme.color.borderDanger`): the theme is incomplete by design — hardcode hex values when needed (see `examples/crm-complex/scenes/Scene2Onboarding.tsx` line `1.5px solid #F09595`).
- **Render hangs at frame 1**: typically means a scene tries to import audio that doesn't exist. Re-run `generate-audio.ps1`.

## Reference example

`examples/crm-complex/` contains the full project that built the `crm-video-complex.mp4` reference. When designing a new video, **read those 4 scene files first** to understand the patterns:
- Scene1DealWon — opportunity won + agent handoff (`CountUp` for ₪82K)
- Scene2Onboarding — parallel two-column agents + email card + auto-elevated case (`AgentCard`, `DataField`, `EventEmit`)
- Scene3Resolution — knowledge generation + schema proposal + conflict resolution (deeper hierarchy)
- Scene4Feedback — feedback loop + KPI grid + CSAT score
