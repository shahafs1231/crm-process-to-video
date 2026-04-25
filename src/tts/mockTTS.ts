/**
 * Mock TTS — generates a proper silent WAV file of exactly durationSec seconds.
 *
 * WAV format is trivial to construct (44-byte header + PCM zeros) and is
 * guaranteed to decode with the correct duration in Chrome, FFmpeg, and
 * Remotion's renderer. The old 52-byte MP3 stub had no decodable duration.
 *
 * Output extension should be .wav — update staticFile() references accordingly.
 */
import fs from "fs";
import path from "path";

function makeSilentWAV(durationSec: number): Buffer {
  const sampleRate = 44100;
  const channels = 1;        // mono is fine for a silent placeholder
  const bitsPerSample = 16;
  const numSamples = Math.ceil(durationSec * sampleRate);
  const dataSize = numSamples * channels * (bitsPerSample / 8);
  const buf = Buffer.alloc(44 + dataSize, 0); // all zeros → silence

  // RIFF chunk descriptor
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4); // total file size − 8
  buf.write("WAVE", 8);

  // fmt sub-chunk (PCM = format 1)
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);                                        // sub-chunk size
  buf.writeUInt16LE(1, 20);                                         // PCM
  buf.writeUInt16LE(channels, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * channels * (bitsPerSample / 8), 28); // byte rate
  buf.writeUInt16LE(channels * (bitsPerSample / 8), 32);            // block align
  buf.writeUInt16LE(bitsPerSample, 34);

  // data sub-chunk (all zeros = silence)
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);
  // bytes 44 … 44+dataSize are already 0

  return buf;
}

export async function writeMockAudio(outPath: string, durationSec: number): Promise<number> {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, makeSilentWAV(durationSec));
  console.log(`[mockTTS] Wrote silent WAV → ${outPath} (${durationSec}s, ${(44 + Math.ceil(durationSec * 44100) * 2) / 1024 | 0} KB)`);
  return durationSec;
}
