import Image from "next/image";
import Link from "next/link";

/** ONX brand mark, linked home. Use tone="light" on dark backgrounds. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="logo" aria-label="Onxcard home">
      <Image src={`/brand/onx-mark-${tone === "light" ? "white" : "black"}.png`} alt="" width={353} height={140} sizes="90px" loading="eager" />
    </Link>
  );
}
