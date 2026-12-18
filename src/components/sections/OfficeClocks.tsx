"use client";

import { useEffect, useState } from "react";
import { regionList, type Region } from "@/config/regions";
import { Tbc } from "@/components/ui/primitives";

const DAY = ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function localParts(region: Region, now: Date) {
  const time = new Intl.DateTimeFormat(region.locale, { timeZone: region.timeZone, hour: "numeric", minute: "2-digit" }).format(now);
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: region.timeZone, weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(now);
  const weekday = DAY.indexOf(parts.find((p) => p.type === "weekday")?.value ?? "");
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const open = region.hours.days.includes(weekday) && hour >= region.hours.open && hour < region.hours.close;
  return { time, open };
}

function hoursLabel(r: Region) {
  const d = r.hours.days;
  const fmt = (h: number) => `${String(h).padStart(2, "0")}:00`;
  return `${DAY[d[0]]}–${DAY[d[d.length - 1]]}, ${fmt(r.hours.open)}–${fmt(r.hours.close)} local time`;
}

export function OfficeClocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div>
      {regionList.map((r) => {
        const info = now ? localParts(r, now) : null;
        return (
          <section key={r.code} className="office" aria-label={`${r.country} contact`}>
            <h2 className="h4">{r.country}</h2>
            <p className="office__time">
              <span className={`office__dot${info?.open ? " office__dot--open" : ""}`} aria-hidden="true" />
              {info ? <>{info.time} in {r.city} · {info.open ? "Within business hours" : "Outside business hours"}</> : <>{r.city}</>}
            </p>
            <p className="muted">{hoursLabel(r)}</p>
            <p>Email: {r.email ? <a href={`mailto:${r.email}`} className="text-link">{r.email}</a> : <Tbc />}</p>
            <p>Phone: {r.phone ? <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="text-link">{r.phone}</a> : <Tbc />}</p>
          </section>
        );
      })}
    </div>
  );
}
