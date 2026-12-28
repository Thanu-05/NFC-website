"use client";

import { useEffect, useRef, useState } from "react";
import { cardDesigns } from "@/data/cards";
import { CardVisual } from "@/components/visuals/CardVisual";
import { Phone, ProfileScreen, QrPattern } from "@/components/visuals/Phone";

type Mode = "nfc" | "qr";
type State = "idle" | "tapping" | "open";

const messages: Record<State, Record<Mode, string>> = {
  idle: { nfc: "Ready. Press “Tap card” to see it in action.", qr: "Ready. Press “Scan code” to see it in action." },
  tapping: { nfc: "Card meets phone…", qr: "Camera reads the code…" },
  open: { nfc: "Profile opened in the browser. No app required.", qr: "Profile opened in the browser. No app required." },
};

export function TapDemo() {
  const [mode, setMode] = useState<Mode>("nfc");
  const [state, setState] = useState<State>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function run() {
    window.clearTimeout(timer.current);
    if (state === "open") {
      setState("idle");
      return;
    }
    setState("tapping");
    timer.current = window.setTimeout(() => setState("open"), 1300);
  }

  function switchMode(next: Mode) {
    window.clearTimeout(timer.current);
    setMode(next);
    setState("idle");
  }

  const action = state === "open" ? "Reset" : mode === "nfc" ? "Tap card" : "Scan code";

  return (
    <div className="tapdemo reveal" data-mode={mode} data-state={state}>
      <div className="tapdemo__copy">
        <p className="eyebrow">Try it</p>
        <h3 className="h2" style={{ fontSize: "var(--fs-xl)" }}>See the moment of connection.</h3>
        <p className="lede">Tap with NFC, or scan the QR code when a phone doesn’t support NFC. Either way, your profile opens instantly in the browser.</p>
        <div className="tapdemo__modes" role="group" aria-label="Sharing method">
          <button type="button" aria-pressed={mode === "nfc"} onClick={() => switchMode("nfc")}>NFC tap</button>
          <button type="button" aria-pressed={mode === "qr"} onClick={() => switchMode("qr")}>QR code</button>
        </div>
        <div>
          <button type="button" className="btn btn--light" onClick={run} disabled={state === "tapping"}>{action}</button>
        </div>
        <p className="tapdemo__live" aria-live="polite">{messages[state][mode]}</p>
      </div>
      <div className="tapdemo__stage" aria-hidden="true">
        <div className="tapdemo__ripple" />
        <div className="tapdemo__phone">
          <Phone>
            {state === "open" ? (
              <div className="tapdemo__screen-open"><ProfileScreen /></div>
            ) : (
              <div className="tapdemo__screen-idle"><b>{mode === "nfc" ? "Hold near" : "Point camera"}</b><span>{mode === "nfc" ? "the top of the phone" : "at the code"}</span></div>
            )}
          </Phone>
        </div>
        <div className="tapdemo__card"><CardVisual image={cardDesigns.essentialWhite.front} sizes="240px" /></div>
        <div className="tapdemo__qr"><QrPattern /></div>
      </div>
    </div>
  );
}
