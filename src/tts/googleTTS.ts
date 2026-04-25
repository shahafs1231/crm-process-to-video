/**
 * Google Cloud Text-to-Speech provider (v1).
 *
 * Uses explicit Hebrew voices — NOT Gemini TTS (which ignores voiceName for Hebrew).
 *
 * Auth: GOOGLE_TTS_API_KEY in .env
 *   Get key: console.cloud.google.com → APIs & Services → Credentials → Create API Key
 *   Enable:  "Cloud Text-to-Speech API" in your GCP project
 *
 * Voice: GOOGLE_TTS_VOICE in .env
 *   Male Hebrew voices:   he-IL-Wavenet-B  (high quality, needs billing)
 *                         he-IL-Standard-B  (free tier, up to 1M chars/mo)
 *   Female Hebrew voices: he-IL-Wavenet-A, he-IL-Standard-A
 *
 * Output: 24 kHz mono 16-bit LINEAR16 PCM → wrapped in WAV → scene1.wav … scene4.wav
 * No extra npm packages required — uses Node.js built-in https.
 */

import * as fs from "fs";
import * as https from "https";
import * as path from "path";
import { writeMockAudio } from "./mockTTS";

const CLOUD_TTS_HOST = "texttospeech.googleapis.com";
const CLOUD_TTS_PATH = "/v1/text:synthesize";
const SAMPLE_RATE = 24000;
const CHANNELS = 1;
const BITS = 16;

/** Wraps raw LINEAR16 PCM bytes in a standard 44-byte RIFF/WAV header. */
function wrapInWAV(pcm: Buffer): Buffer {
  const dataSize = pcm.length;
  const buf = Buffer.alloc(44 + dataSize, 0);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);                               // PCM
  buf.writeUInt16LE(CHANNELS, 22);
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * CHANNELS * (BITS / 8), 28);
  buf.writeUInt16LE(CHANNELS * (BITS / 8), 32);
  buf.writeUInt16LE(BITS, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);
  pcm.copy(buf, 44);
  return buf;
}

/** POST to Cloud TTS, return base64-encoded LINEAR16 PCM audio. */
function callCloudTTS(text: string, apiKey: string, voiceName: string): Promise<string> {
  const body = JSON.stringify({
    input: { text },
    voice: {
      languageCode: "he-IL",
      name: voiceName,
    },
    audioConfig: {
      audioEncoding: "LINEAR16",
      sampleRateHertz: SAMPLE_RATE,
    },
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: CLOUD_TTS_HOST,
        path: `${CLOUD_TTS_PATH}?key=${encodeURIComponent(apiKey)}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          try {
            const parsed = JSON.parse(raw) as {
              audioContent?: string;
              error?: { message: string; status: string };
            };
            if (parsed.error) {
              reject(new Error(`Cloud TTS error (${parsed.error.status}): ${parsed.error.message}`));
            } else if (!parsed.audioContent) {
              reject(new Error(`Cloud TTS returned no audioContent. Response: ${raw.slice(0, 300)}`));
            } else {
              resolve(parsed.audioContent);
            }
          } catch (e) {
            reject(new Error(`Failed to parse Cloud TTS response: ${raw.slice(0, 200)}`));
          }
        });
      }
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

/**
 * Generate Hebrew TTS audio via Google Cloud Text-to-Speech, write as WAV to outPath.
 * Falls back to silent mock WAV when GOOGLE_TTS_API_KEY is absent.
 * Returns actual audio duration in seconds.
 */
export async function generateAudio(
  text: string,
  outPath: string,
  mockDurationSec: number
): Promise<number> {
  const apiKey = process.env.GOOGLE_TTS_API_KEY;

  if (!apiKey) {
    console.log("[cloudTTS] No GOOGLE_TTS_API_KEY — using mock TTS");
    return writeMockAudio(outPath, mockDurationSec);
  }

  const voice = process.env.GOOGLE_TTS_VOICE ?? "he-IL-Wavenet-B";
  console.log(`[cloudTTS] Calling Cloud TTS (voice: ${voice})…`);

  const audioData = await callCloudTTS(text, apiKey, voice);

  // audioData is base64-encoded raw LINEAR16 PCM (no WAV header)
  const pcm = Buffer.from(audioData, "base64");
  const wav = wrapInWAV(pcm);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, wav);

  const durationSec = pcm.length / (SAMPLE_RATE * CHANNELS * (BITS / 8));
  console.log(
    `[cloudTTS] Wrote ${path.basename(outPath)} (${durationSec.toFixed(1)}s, ${(wav.length / 1024).toFixed(0)} KB)`
  );

  return durationSec;
}
