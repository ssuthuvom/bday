import type { CSSProperties } from "react";
import type { StampVariant } from "../content/birthday-content";

const STAMPS: Record<StampVariant, { glyph: string; word: string }> = {
  sun: { glyph: "☀", word: "SUMMER" },
  shell: { glyph: "◍", word: "SEASHORE" },
  wave: { glyph: "≈", word: "TIDE & TIME" },
  bloom: { glyph: "✿", word: "PORCH POST" },
  star: { glyph: "★", word: "GOLDEN HOUR" },
};

const TILTS = [-2, 1.4, -1, 2, -1.6, 1, -0.8, 1.8, -1.2];

export default function Envelope({
  id,
  index,
  recipientName,
  signature,
  envelopeName,
  paper = "cream",
  stamp = "sun",
  read,
  onOpen,
}: {
  id: string;
  index: number;
  recipientName: string;
  signature: string;
  envelopeName?: string;
  paper?: string;
  stamp?: StampVariant;
  read: boolean;
  onOpen: () => void;
}) {
  const stampInfo = STAMPS[stamp] ?? STAMPS.sun;
  const displayName = envelopeName ?? signature;
  const initial = displayName.charAt(0).toUpperCase();
  const style = { "--tilt": `${TILTS[index % TILTS.length]}deg` } as CSSProperties;

  return (
    <button
      type="button"
      id={`envelope-${id}`}
      className={`envelope paper-${paper}${read ? " is-opened" : ""}`}
      style={style}
      onClick={onOpen}
      aria-label={
        read
          ? `Re-read the letter from ${displayName} (already opened)`
          : `Open the letter from ${displayName}`
      }
    >
      <span aria-hidden="true" className="envelope-flap" />
      <span aria-hidden="true" className="envelope-seal">
        {read ? "✓" : initial}
      </span>
      <span aria-hidden="true" className="envelope-stamp">
        <span className="stamp-glyph">{stampInfo.glyph}</span>
        <span className="stamp-word">{stampInfo.word}</span>
      </span>
      <span aria-hidden="true" className="envelope-postmark" />
      <span className="envelope-address">
        <span className="envelope-for">for {recipientName}</span>
        <span className="envelope-signature">— {displayName}</span>
      </span>
      {read ? (
        <span aria-hidden="true" className="envelope-opened-stamp">
          Opened
        </span>
      ) : null}
      <span className="envelope-status">{read ? "Opened ✓" : "Sealed — tap to open"}</span>
    </button>
  );
}
