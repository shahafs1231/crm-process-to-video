/**
 * Generic TTS audio generator for crm-process-to-video.
 *
 * Usage:
 *   npx ts-node --project tsconfig.node.json scripts/generate-audio.ts --project=<slug>
 *
 * Reads narration scripts from `src/projects/<slug>/scripts.ts` (must export
 * `SCENE_SCRIPTS: SceneScript[]`), synthesizes Hebrew TTS via
 * Google Cloud Text-to-Speech, and writes:
 *   public/audio/<slug>/scene1.wav … sceneN.wav
 *   public/audio/<slug>/durations.json   (array of seconds, one per scene)
 *
 * Requires GOOGLE_TTS_API_KEY in .env (falls back to silent mock if absent).
 */
import * as dotenv from "dotenv";
import * as path from "path";
import * as fs from "fs";
import { generateAudio } from "../src/tts/googleTTS";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

interface SceneScript {
  id: number;
  label: string;
  text: string;
  mockDurationSec: number;
}

function getProjectArg(): string {
  const arg = process.argv.find((a) => a.startsWith("--project="));
  if (!arg) {
    console.error("Usage: generate-audio.ts --project=<slug>");
    process.exit(1);
  }
  return arg.split("=")[1];
}

async function main() {
  const slug = getProjectArg();
  const scriptsPath = path.resolve(__dirname, `../src/projects/${slug}/scripts.ts`);

  if (!fs.existsSync(scriptsPath)) {
    console.error(`✗ Project not found: ${scriptsPath}`);
    process.exit(1);
  }

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mod = require(scriptsPath);
  const scripts = (mod.SCENE_SCRIPTS ?? mod.default) as SceneScript[];
  if (!Array.isArray(scripts)) {
    console.error(`✗ ${scriptsPath} must export SCENE_SCRIPTS: SceneScript[]`);
    process.exit(1);
  }

  const audioDir = path.resolve(__dirname, `../public/audio/${slug}`);
  fs.mkdirSync(audioDir, { recursive: true });

  console.log(`=== ${slug} — Audio Generation (${scripts.length} scenes) ===\n`);

  const durations: number[] = [];
  for (const scene of scripts) {
    const outPath = path.join(audioDir, `scene${scene.id}.wav`);
    console.log(`\n[Scene ${scene.id}] ${scene.label}`);
    const durationSec = await generateAudio(scene.text, outPath, scene.mockDurationSec);
    durations.push(durationSec);
  }

  const durationsPath = path.join(audioDir, "durations.json");
  fs.writeFileSync(durationsPath, JSON.stringify(durations));
  console.log(`\n✓ Written durations.json: ${JSON.stringify(durations)}`);
  console.log(`✓ Total video length: ${durations.reduce((a, b) => a + b, 0).toFixed(1)}s`);
}

main().catch((err) => { console.error(err); process.exit(1); });
