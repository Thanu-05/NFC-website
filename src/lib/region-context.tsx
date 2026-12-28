"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { defaultRegion, isRegionCode, regions, type Region, type RegionCode } from "@/config/regions";

const STORAGE_KEY = "wzcard.region";

type RegionContextValue = { region: Region; setRegion: (code: RegionCode) => void };

const RegionContext = createContext<RegionContextValue | null>(null);

function detectRegion(): RegionCode {
  if (typeof navigator === "undefined") return defaultRegion;
  const langs = navigator.languages ?? [navigator.language];
  if (langs.some((l) => /-LK$/i.test(l) || /^(si|ta)\b/i.test(l))) return "LK";
  try {
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Colombo") return "LK";
  } catch {}
  return defaultRegion;
}

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [code, setCode] = useState<RegionCode>(defaultRegion);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setCode(isRegionCode(stored) ? stored : detectRegion());
  }, []);

  const setRegion = useCallback((next: RegionCode) => {
    setCode(next);
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.dataset.region = next;
  }, []);

  const value = useMemo(() => ({ region: regions[code], setRegion }), [code, setRegion]);
  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion() {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error("useRegion must be used within RegionProvider");
  return ctx;
}
