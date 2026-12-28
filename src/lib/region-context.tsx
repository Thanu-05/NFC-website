"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { isCountryCode, regionForCountry } from "@/config/countries";
import { defaultRegion, isRegionCode, regions, type Region, type RegionCode } from "@/config/regions";

const REGION_KEY = "wzcard.region";
const COUNTRY_KEY = "wzcard.country";

type RegionContextValue = {
  /** The market that sets prices and currency. Follows `country`. */
  region: Region;
  /** Delivery country, as an ISO code. */
  country: string;
  setRegion: (code: RegionCode) => void;
  setCountry: (code: string) => void;
};

const RegionContext = createContext<RegionContextValue | null>(null);

/** Used until, or instead of, the IP lookup. Language is ignored: it says little about location. */
function guessCountry(): string {
  try {
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Colombo") return "LK";
  } catch {}
  return defaultRegion;
}

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountryState] = useState<string>(defaultRegion);
  const chosen = useRef(false);

  useEffect(() => {
    const storedCountry = localStorage.getItem(COUNTRY_KEY);
    const storedRegion = localStorage.getItem(REGION_KEY);
    const stored = isCountryCode(storedCountry) ? storedCountry : isRegionCode(storedRegion) ? storedRegion : null;
    if (stored) {
      chosen.current = true;
      setCountryState(stored);
      return;
    }
    setCountryState(guessCountry());

    const controller = new AbortController();
    fetch("/api/country", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        // Never override a choice made while the lookup was running.
        if (!chosen.current && !controller.signal.aborted && isCountryCode(data?.country)) setCountryState(data.country);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const setCountry = useCallback((next: string) => {
    if (!isCountryCode(next)) return;
    chosen.current = true;
    setCountryState(next);
    localStorage.setItem(COUNTRY_KEY, next);
  }, []);

  const value = useMemo(
    () => ({ region: regions[regionForCountry(country)], country, setRegion: setCountry, setCountry }),
    [country, setCountry],
  );
  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion() {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error("useRegion must be used within RegionProvider");
  return ctx;
}
