"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, SlidersHorizontal } from "lucide-react";
import { useAudio } from "./audio-provider";

export function AudioControls() {
  const { soundEnabled, toggleSound, volume, setVolume, playSound } = useAudio();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative flex items-center">
      <div className="flex items-center rounded-full bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 p-0.5">
        <button
          type="button"
          onClick={toggleSound}
          className={`p-1.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
            soundEnabled
              ? "text-blue-600 dark:text-blue-400 hover:bg-white dark:hover:bg-slate-700"
              : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          }`}
          aria-label={soundEnabled ? "Matikan efek suara" : "Nyalakan efek suara"}
          title={soundEnabled ? "Sound ON (Klik untuk matikan)" : "Sound OFF (Klik untuk nyalakan)"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="p-1.5 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-700 transition-colors focus:outline-none"
          aria-label="Pengaturan volume"
          title="Pengaturan Volume"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </button>
      </div>

      {open && (
        <div className="absolute right-0 top-11 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-4 z-50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
              Efek Suara Retro
            </span>
            <button
              type="button"
              onClick={toggleSound}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors ${
                soundEnabled
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
              }`}
            >
              {soundEnabled ? "ON" : "OFF"}
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Volume</span>
              <span className="font-mono font-semibold">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              disabled={!soundEnabled}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              onMouseUp={() => {
                if (soundEnabled) playSound("materials");
              }}
              onTouchEnd={() => {
                if (soundEnabled) playSound("materials");
              }}
              className="w-full accent-blue-600 cursor-pointer disabled:opacity-40"
              aria-label="Atur volume efek suara"
            />
          </div>
        </div>
      )}
    </div>
  );
}
