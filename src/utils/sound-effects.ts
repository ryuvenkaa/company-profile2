// 8-bit Retro Sound Synthesizer using Web Audio API
// Zero external audio files, lightweight, legal, and respects user interaction & volume.

export type SoundEffectName =
  | "home"
  | "about"
  | "materials"
  | "activities"
  | "guest"
  | "quizStart"
  | "quizCorrect"
  | "quizWrong"
  | "konamiSuccess"
  | "crtExit";

interface ToneStep {
  freq: number;
  duration: number;
  delay: number;
  type: OscillatorType;
  gainMultiplier?: number;
}

const SOUND_MAP: Record<SoundEffectName, ToneStep[]> = {
  // 1. Beranda: Soft 8-bit welcome blip
  home: [
    { freq: 523.25, duration: 0.07, delay: 0, type: "triangle", gainMultiplier: 0.8 },
    { freq: 659.25, duration: 0.09, delay: 0.06, type: "triangle", gainMultiplier: 0.9 },
  ],
  // 2. Tentang: Retro menu selection sound
  about: [
    { freq: 392.0, duration: 0.06, delay: 0, type: "square", gainMultiplier: 0.35 },
    { freq: 493.88, duration: 0.08, delay: 0.05, type: "triangle", gainMultiplier: 0.7 },
  ],
  // 3. Materi: Digital selection beep
  materials: [
    { freq: 587.33, duration: 0.07, delay: 0, type: "sine", gainMultiplier: 0.85 },
    { freq: 783.99, duration: 0.07, delay: 0.05, type: "triangle", gainMultiplier: 0.7 },
  ],
  // 4. Kegiatan: Short arcade click
  activities: [
    { freq: 440.0, duration: 0.045, delay: 0, type: "square", gainMultiplier: 0.35 },
    { freq: 660.0, duration: 0.055, delay: 0.035, type: "square", gainMultiplier: 0.3 },
  ],
  // 5. Masuk sebagai Tamu: Confirmation sound
  guest: [
    { freq: 523.25, duration: 0.07, delay: 0, type: "triangle", gainMultiplier: 0.8 },
    { freq: 659.25, duration: 0.07, delay: 0.06, type: "triangle", gainMultiplier: 0.85 },
    { freq: 783.99, duration: 0.12, delay: 0.12, type: "triangle", gainMultiplier: 0.9 },
  ],
  // 6. Memulai kuis: Game start sound
  quizStart: [
    { freq: 523.25, duration: 0.07, delay: 0, type: "square", gainMultiplier: 0.35 },
    { freq: 659.25, duration: 0.07, delay: 0.07, type: "square", gainMultiplier: 0.35 },
    { freq: 783.99, duration: 0.07, delay: 0.14, type: "square", gainMultiplier: 0.4 },
    { freq: 1046.5, duration: 0.16, delay: 0.21, type: "triangle", gainMultiplier: 0.9 },
  ],
  // 7. Jawaban benar: 8-bit success sound
  quizCorrect: [
    { freq: 587.33, duration: 0.07, delay: 0, type: "triangle", gainMultiplier: 0.85 },
    { freq: 880.0, duration: 0.14, delay: 0.07, type: "triangle", gainMultiplier: 0.95 },
  ],
  // 8. Jawaban salah: Soft error beep
  quizWrong: [
    { freq: 311.13, duration: 0.09, delay: 0, type: "triangle", gainMultiplier: 0.7 },
    { freq: 246.94, duration: 0.14, delay: 0.08, type: "triangle", gainMultiplier: 0.65 },
  ],
  // 9. Konami Code berhasil: Retro system activation sound
  konamiSuccess: [
    { freq: 220.0, duration: 0.06, delay: 0, type: "sawtooth", gainMultiplier: 0.3 },
    { freq: 440.0, duration: 0.06, delay: 0.06, type: "square", gainMultiplier: 0.35 },
    { freq: 659.25, duration: 0.07, delay: 0.12, type: "square", gainMultiplier: 0.35 },
    { freq: 880.0, duration: 0.08, delay: 0.19, type: "square", gainMultiplier: 0.4 },
    { freq: 1318.5, duration: 0.18, delay: 0.27, type: "triangle", gainMultiplier: 0.85 },
  ],
  // 10. Keluar dari CRT Mode: Retro shutdown sound
  crtExit: [
    { freq: 659.25, duration: 0.07, delay: 0, type: "triangle", gainMultiplier: 0.75 },
    { freq: 440.0, duration: 0.08, delay: 0.06, type: "triangle", gainMultiplier: 0.65 },
    { freq: 220.0, duration: 0.15, delay: 0.13, type: "sine", gainMultiplier: 0.55 },
  ],
};

let sharedAudioCtx: AudioContext | null = null;
let lastPlayedAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playRetroSound(name: SoundEffectName, volume = 0.35): void {
  const nowMs = Date.now();
  // Hindari suara bertumpuk jika pengguna klik terlalu cepat (< 45ms)
  if (nowMs - lastPlayedAt < 45 && name !== "konamiSuccess" && name !== "crtExit") {
    return;
  }
  lastPlayedAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  const steps = SOUND_MAP[name];
  if (!steps) return;

  const safeVolume = Math.max(0, Math.min(1, volume)) * 0.25;
  if (safeVolume <= 0) return;

  const baseTime = ctx.currentTime;

  steps.forEach((step) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = step.type;
    osc.frequency.setValueAtTime(step.freq, baseTime + step.delay);

    const stepGain = safeVolume * (step.gainMultiplier ?? 1);
    gain.gain.setValueAtTime(0.0001, baseTime + step.delay);
    gain.gain.exponentialRampToValueAtTime(stepGain, baseTime + step.delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      baseTime + step.delay + step.duration
    );

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(baseTime + step.delay);
    osc.stop(baseTime + step.delay + step.duration + 0.02);
  });
}
