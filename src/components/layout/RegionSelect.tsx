"use client";

import { useId } from "react";
import { isRegionCode, regionList } from "@/config/regions";
import { useRegion } from "@/lib/region-context";
import { Icon } from "@/components/ui/Icon";

export function RegionSelect({ dark = false }: { dark?: boolean }) {
  const { region, setRegion } = useRegion();
  const id = useId();
  return (
    <div className={`region-select${dark ? " region-select--dark" : ""}`}>
      <label htmlFor={id} className="sr-only">Country and currency</label>
      <select id={id} value={region.code} onChange={(e) => isRegionCode(e.target.value) && setRegion(e.target.value)}>
        {regionList.map((r) => (
          <option key={r.code} value={r.code}>
            {r.country} · {r.currency}
          </option>
        ))}
      </select>
      <Icon name="chevron" />
    </div>
  );
}
