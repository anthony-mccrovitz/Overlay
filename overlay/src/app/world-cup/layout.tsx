import { getMeta } from "@/lib/wcData";
import { worldCupOver } from "@/lib/wc";
import { longDate } from "@/lib/status";

export const dynamic = "force-dynamic";

/** Once the final is played, every page in this section is an archive. */
export default async function WorldCupLayout({ children }: { children: React.ReactNode }) {
  if (!worldCupOver()) return children;
  const meta = await getMeta();
  return (
    <>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "24px 16px 0" }}>
        <div className="panel" style={{ padding: "14px 18px", fontSize: 13, lineHeight: 1.6, color: "var(--text-secondary)" }}>
          <strong style={{ color: "var(--text-bright)" }}>Archive: World Cup 2026 ended on July 19, 2026.</strong>{" "}
          {meta?.generated && (
            <>
              The numbers in this section were last recalculated on {longDate(meta.generated)}, so read them as a
              demonstration of the model, not as forecasts made before each match.
            </>
          )}
        </div>
      </div>
      {children}
    </>
  );
}
