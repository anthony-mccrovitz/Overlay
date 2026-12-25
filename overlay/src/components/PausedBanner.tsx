import Link from "next/link";
import { longDate } from "@/lib/status";

export function PausedBanner({ lastPick }: { lastPick: string | null }) {
  return (
    <div
      role="status"
      style={{
        borderBottom: "1px solid var(--border)", background: "var(--bg-raised)",
        padding: "10px 24px", textAlign: "center", fontSize: 13, lineHeight: 1.6,
        color: "var(--text-secondary)",
      }}
    >
      <strong style={{ color: "var(--text-bright)" }}>Daily picks are paused.</strong>{" "}
      {lastPick && <>The last pick was posted for {longDate(lastPick)}. </>}
      The <Link href="/record" style={{ color: "var(--accent-hi)" }}>record</Link> and{" "}
      <Link href="/tools" style={{ color: "var(--accent-hi)" }}>free tools</Link> are still here.
    </div>
  );
}
