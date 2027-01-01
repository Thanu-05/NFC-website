"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Save contact, share and copy-link buttons. */
export function ProfileActions({ vcardUrl, title }: { vcardUrl: string; title: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Link copied");
    } catch {
      setStatus("Couldn’t copy. Please copy the address from your browser.");
    }
  }

  async function share() {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title, url: window.location.href });
    } catch (error) {
      // Closing the share sheet is not an error.
      if ((error as Error).name !== "AbortError") await copy();
    }
  }

  return (
    <div>
      <div className="pcard__tools">
        <a href={vcardUrl} className="pcard__tool"><Icon name="download" />Save contact</a>
        <button type="button" className="pcard__tool" onClick={share}><Icon name="share" />Share</button>
        <button type="button" className="pcard__tool" onClick={copy}><Icon name="link" />Copy link</button>
      </div>
      <p className="pcard__status" role="status">{status}</p>
    </div>
  );
}
