"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Power, ShieldAlert, Cpu } from "lucide-react";
import { useAudio } from "./audio-provider";

const KONAMI_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

export function CrtEasterEgg() {
  const [crtActive, setCrtActive] = useState(false);
  const [booting, setBooting] = useState(false);
  const bufferRef = useRef<string[]>([]);
  const { playSound } = useAudio();

  const activateCrt = useCallback(() => {
    playSound("konamiSuccess");
    setBooting(true);
    setCrtActive(true);
    document.documentElement.classList.add("crt-mode-active");
    setTimeout(() => {
      setBooting(false);
    }, 650);
  }, [playSound]);

  const closeCrt = useCallback(() => {
    playSound("crtExit");
    document.documentElement.classList.remove("crt-mode-active");
    setCrtActive(false);
    setBooting(false);
  }, [playSound]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Tutup CRT mode dengan tombol Escape jika sedang aktif
      if (crtActive && e.key === "Escape") {
        closeCrt();
        return;
      }

      // Jangan aktifkan saat pengunjung mengetik di input, textarea, select, atau elemen editable
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      bufferRef.current = [...bufferRef.current, key].slice(-KONAMI_SEQUENCE.length);

      const matched = KONAMI_SEQUENCE.every(
        (expected, idx) => bufferRef.current[idx] === expected
      );

      if (matched) {
        bufferRef.current = [];
        if (!crtActive) {
          activateCrt();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.classList.remove("crt-mode-active");
    };
  }, [crtActive, activateCrt, closeCrt]);

  return (
    <AnimatePresence>
      {crtActive && (
        <motion.div
          initial={{ opacity: 0, scaleY: 0.05 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0, scaleY: 0.05 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[100] bg-black text-[#39ff14] font-mono flex items-center justify-center p-4 sm:p-8 overflow-y-auto select-none"
          role="dialog"
          aria-modal="true"
          aria-label="CRT Retro Terminal Mode"
        >
          {/* Scanlines overlay */}
          <div className="crt-scanlines pointer-events-none fixed inset-0 z-10" />

          {/* Main CRT Terminal Box */}
          <div className="relative z-20 w-full max-w-2xl border-2 border-[#39ff14]/60 bg-black/95 p-6 sm:p-10 rounded-lg shadow-[0_0_40px_rgba(57,255,20,0.2)]">
            {/* Top Terminal Header */}
            <div className="flex items-center justify-between border-b border-[#39ff14]/30 pb-3 mb-6 text-xs">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 animate-pulse" />
                <span className="tracking-widest uppercase">
                  TKJ-BANJARASRI // RETRO-CRT v1.98
                </span>
              </div>
              <span className="px-2 py-0.5 border border-[#39ff14]/50 text-[10px] rounded">
                STATUS: ONLINE
              </span>
            </div>

            {booting ? (
              <div className="py-12 space-y-2 text-sm">
                <p className="crt-glitch font-bold">&gt; INITIALIZING CRT PHOSPHOR DISPLAY...</p>
                <p>&gt; LOADING TKJ KERNEL MODULES...</p>
                <p>&gt; BYPASSING STANDARD UI LAYER...</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#39ff14]/80">
                    <ShieldAlert className="w-4 h-4" />
                    <span>SECURE LAB CHANNEL</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-wider crt-glitch">
                    SYSTEM OVERRIDE
                  </h2>
                </div>

                <div className="border-l-2 border-[#39ff14] pl-4 space-y-1.5 text-sm sm:text-base">
                  <p className="font-bold">ACCESS GRANTED.</p>
                  <p className="font-bold">WELCOME, EXPLORER.</p>
                  <p className="text-[#39ff14]/90">You discovered a hidden feature.</p>
                  <p className="text-[#39ff14]/90">Connection established.</p>
                </div>

                <div className="bg-[#39ff14]/10 border border-[#39ff14]/30 p-4 rounded text-xs space-y-1.5 text-[#39ff14]/90">
                  <div className="flex items-center gap-2 font-bold">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>NODE TELEMETRY — TKJ SMK BANJARASRI</span>
                  </div>
                  <p>&gt; Lab Jaringan: 4 Core Kompetensi Terhubung</p>
                  <p>&gt; Protokol: Code • Linux • Connect • MikroTik</p>
                  <p>&gt; Pesan Rahasia: Terus bereksperimen &amp; belajar teknologi!</p>
                </div>

                <div className="pt-4 border-t border-[#39ff14]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] text-[#39ff14]/70">
                    Tekan ESC atau klik tombol di samping untuk kembali.
                  </span>

                  <button
                    type="button"
                    onClick={closeCrt}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#39ff14] text-black hover:bg-[#7aff5f] transition-colors rounded cursor-pointer"
                  >
                    <Power className="w-4 h-4" />
                    <span>Keluar dari CRT Mode</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
