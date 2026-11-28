import { MoonStar, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { t } from "../../i18n";

type Seal = "sun" | "moon";

export function AbbeyFrame() {
  const [reveal, setReveal] = useState<{ seal: Seal; sequence: number } | null>(null);
  const touchSeal = (seal: Seal) => setReveal((previous) => ({ seal, sequence: (previous?.sequence ?? 0) + 1 }));
  useEffect(() => {
    if (!reveal) return;
    const timeout = window.setTimeout(() => setReveal(null), 5400);
    return () => window.clearTimeout(timeout);
  }, [reveal]);

  return (
    <>
      {reveal && (
        <div key={reveal.sequence} className={`abbey-vision abbey-vision--${reveal.seal}`} aria-hidden="true">
          {reveal.seal === "sun" ? <><i /><i /><i /></> : <i />}
        </div>
      )}
      <div className="abbey-frame">
        <button type="button" aria-label={t.abbeySunSeal} onClick={() => touchSeal("sun")}>
          <Sun size={17} strokeWidth={1.4} aria-hidden="true" />
        </button>
        <span className="abbey-frame__legend" aria-live="polite" aria-atomic="true">
          {reveal ? (reveal.seal === "sun" ? t.abbeySunReveal : t.abbeyMoonReveal) : t.abbeyName}
        </span>
        <button type="button" aria-label={t.abbeyMoonSeal} onClick={() => touchSeal("moon")}>
          <MoonStar size={16} strokeWidth={1.4} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
