"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { playRetroSound, SoundEffectName } from "@/utils/sound-effects";

interface AudioContextValue {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  volume: number;
  setVolume: (vol: number) => void;
  playSound: (name: SoundEffectName) => void;
}

const AudioSettingsContext = createContext<AudioContextValue>({
  soundEnabled: true,
  setSoundEnabled: () => {},
  toggleSound: () => {},
  volume: 0.4,
  setVolume: () => {},
  playSound: () => {},
});

const STORAGE_ENABLED_KEY = "tkj_sound_enabled";
const STORAGE_VOLUME_KEY = "tkj_sound_volume";

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(true);
  const [volume, setVolumeState] = useState<number>(0.4);

  useEffect(() => {
    try {
      const savedEnabled = localStorage.getItem(STORAGE_ENABLED_KEY);
      if (savedEnabled !== null) {
        setSoundEnabledState(savedEnabled === "true");
      }
      const savedVol = localStorage.getItem(STORAGE_VOLUME_KEY);
      if (savedVol !== null) {
        const parsed = parseFloat(savedVol);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          setVolumeState(parsed);
        }
      }
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
  }, []);

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled);
    try {
      localStorage.setItem(STORAGE_ENABLED_KEY, String(enabled));
    } catch {}
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_ENABLED_KEY, String(next));
      } catch {}
      if (next) {
        playRetroSound("activities", volume);
      }
      return next;
    });
  }, [volume]);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    try {
      localStorage.setItem(STORAGE_VOLUME_KEY, String(clamped));
    } catch {}
  }, []);

  const playSound = useCallback(
    (name: SoundEffectName) => {
      if (!soundEnabled) return;
      playRetroSound(name, volume);
    },
    [soundEnabled, volume]
  );

  return (
    <AudioSettingsContext.Provider
      value={{
        soundEnabled,
        setSoundEnabled,
        toggleSound,
        volume,
        setVolume,
        playSound,
      }}
    >
      {children}
    </AudioSettingsContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioSettingsContext);
}
