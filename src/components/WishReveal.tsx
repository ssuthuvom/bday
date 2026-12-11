import { useEffect, useMemo, useRef, useState } from "react";
import type { BirthdayContent } from "../content/birthday-content";

/** Happy Birthday melody (public domain) as freq/beats, in G major. */
const G4 = 392;
const A4 = 440;
const B4 = 493.88;
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const FS5 = 739.99;
const G5 = 783.99;
const BEAT_SECONDS = 0.38;

const HAPPY_BIRTHDAY: Array<{ freq: number; beats: number }> = [
  { freq: G4, beats: 0.75 }, { freq: G4, beats: 0.25 }, { freq: A4, beats: 1 }, { freq: G4, beats: 1 }, { freq: C5, beats: 1 }, { freq: B4, beats: 1.75 }, { freq: 0, beats: 0.25 },
  { freq: G4, beats: 0.75 }, { freq: G4, beats: 0.25 }, { freq: A4, beats: 1 }, { freq: G4, beats: 1 }, { freq: D5, beats: 1 }, { freq: C5, beats: 1.75 }, { freq: 0, beats: 0.25 },
  { freq: G4, beats: 0.75 }, { freq: G4, beats: 0.25 }, { freq: G5, beats: 1 }, { freq: E5, beats: 1 }, { freq: C5, beats: 1 }, { freq: B4, beats: 1 }, { freq: A4, beats: 1.75 }, { freq: 0, beats: 0.25 },
  { freq: FS5, beats: 0.75 }, { freq: FS5, beats: 0.25 }, { freq: E5, beats: 1 }, { freq: C5, beats: 1 }, { freq: D5, beats: 1 }, { freq: C5, beats: 2 },
];

const CONFETTI_COLORS = ["#e2604e", "#ffcf6e", "#3e6e7e", "#f2a988", "#8fae9b", "#fff6e8"];

/** Scattered, handwritten feel for the final names — deliberately not a neat
 *  ordered grid. Indexed to match the letters array. */
const SIGNATURE_SCATTER = [
  { rotate: "-7deg", y: "7px", size: "2rem" },
  { rotate: "5deg", y: "-3px", size: "1.8rem" },
  { rotate: "-3deg", y: "4px", size: "2.1rem" },
  { rotate: "8deg", y: "-5px", size: "1.75rem" },
  { rotate: "-9deg", y: "2px", size: "1.95rem" },
  { rotate: "3deg", y: "8px", size: "2rem" },
  { rotate: "-5deg", y: "-4px", size: "1.85rem" },
  { rotate: "6deg", y: "5px", size: "2.05rem" },
];

export default function WishReveal({
  content,
  readCount,
  unlocked,
}: {
  content: BirthdayContent;
  readCount: number;
  unlocked: boolean;
}) {
  const total = content.letters.length;
  const [cut, setCut] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const endTimerRef = useRef<number | null>(null);

  const confetti = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: 16 + ((i * 29) % 68),
        top: 10 + ((i * 11) % 18),
        delay: (i % 12) * 0.09,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        width: 6 + (i % 3) * 2,
        height: 10 + (i % 4) * 2,
      })),
    [],
  );

  function stopTune() {
    if (endTimerRef.current !== null) {
      window.clearTimeout(endTimerRef.current);
      endTimerRef.current = null;
    }
    const ctx = audioCtxRef.current;
    audioCtxRef.current = null;
    if (ctx) void ctx.close().catch(() => undefined);
    setPlaying(false);
  }

  // Close any playing tune if the reveal unmounts.
  useEffect(() => {
    return () => {
      if (endTimerRef.current !== null) window.clearTimeout(endTimerRef.current);
      const ctx = audioCtxRef.current;
      if (ctx) void ctx.close().catch(() => undefined);
    };
  }, []);

  function playTune() {
    try {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      audioCtxRef.current = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.2;
      master.connect(ctx.destination);
      let t = ctx.currentTime + 0.08;
      let totalBeats = 0;
      for (const note of HAPPY_BIRTHDAY) {
        totalBeats += note.beats;
        const dur = note.beats * BEAT_SECONDS;
        if (note.freq > 0) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = note.freq;
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(1, t + 0.03);
          gain.gain.setValueAtTime(1, t + Math.max(0.03, dur - 0.06));
          gain.gain.linearRampToValueAtTime(0.0001, t + dur);
          osc.connect(gain);
          gain.connect(master);
          osc.start(t);
          osc.stop(t + dur + 0.05);
        }
        t += dur;
      }
      setPlaying(true);
      endTimerRef.current = window.setTimeout(
        () => {
          setPlaying(false);
          audioCtxRef.current = null;
          void ctx.close().catch(() => undefined);
        },
        totalBeats * BEAT_SECONDS * 1000 + 400,
      );
    } catch {
      setPlaying(false);
    }
  }

  function handleCakeButton() {
    if (cut) {
      setCut(false);
      stopTune();
      return;
    }
    setCut(true);
    playTune();
  }

  if (!unlocked) {
    return (
      <section id="wish" aria-labelledby="wish-locked-heading" className="wish-section">
        <div className="wish-locked">
          <p className="kicker">One last thing — sealed</p>
          <h2 id="wish-locked-heading" className="wish-locked-title">
            A sunrise cake is still waiting
          </h2>
          <p className="wish-locked-copy">
            Open all eight letters — in any order — and this card unlocks itself, cake and all.{" "}
            <strong>
              {readCount} of {total} letters opened
            </strong>{" "}
            so far.
          </p>
          <div className="wish-dots" aria-hidden="true">
            {content.letters.map((letter, i) => (
              <span key={letter.id} className={`wish-dot${i < readCount ? " is-filled" : ""}`} />
            ))}
          </div>
          <p className="sr-only" role="status">
            {readCount} of {total} letters opened. Open all eight to unlock the birthday card.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="wish" aria-labelledby="wish-heading" className="wish-section">
      {/* ---------- virtual sunrise cake-cutting ---------- */}
      <div className={`cake-session${cut ? " is-cut" : ""}`}>
        <span aria-hidden="true" className="cake-sun-rays" />
        <span aria-hidden="true" className="cake-sun" />
        <span aria-hidden="true" className="cake-cloud cloud-one" />
        <span aria-hidden="true" className="cake-cloud cloud-two" />
        <span aria-hidden="true" className="cake-birds">
          <svg viewBox="0 0 190 54" fill="none" stroke="#1e3350" strokeWidth="4.5" strokeLinecap="round">
            <path d="M8 28 q12 -11 24 0 q12 -11 24 0" />
            <path d="M66 14 q10 -9 20 0 q10 -9 20 0" />
            <path d="M118 32 q11 -10 22 0 q11 -10 22 0" />
          </svg>
        </span>
        {/* swaying palms framing the corners */}
        <svg aria-hidden="true" className="cake-palm palm-left" viewBox="0 0 200 260">
          <path d="M34 260 Q48 172 72 98" fill="none" stroke="#7a5230" strokeWidth="14" strokeLinecap="round" />
          <g className="palm-fronds" fill="#2c6e63">
            <path d="M72 94 Q18 58 4 82 Q36 84 72 102 Z" />
            <path d="M72 92 Q36 44 12 52 Q40 74 70 98 Z" />
            <path d="M74 90 Q70 36 44 22 Q66 58 76 94 Z" />
            <path d="M76 92 Q104 40 132 42 Q104 70 80 98 Z" />
            <path d="M78 96 Q124 66 152 84 Q114 96 82 104 Z" />
          </g>
          <circle cx="66" cy="100" r="9" fill="#6f4f33" />
          <circle cx="82" cy="102" r="8" fill="#6f4f33" />
        </svg>
        <svg aria-hidden="true" className="cake-palm palm-right" viewBox="0 0 200 260">
          <path d="M34 260 Q48 172 72 98" fill="none" stroke="#7a5230" strokeWidth="14" strokeLinecap="round" />
          <g className="palm-fronds" fill="#2c6e63">
            <path d="M72 94 Q18 58 4 82 Q36 84 72 102 Z" />
            <path d="M72 92 Q36 44 12 52 Q40 74 70 98 Z" />
            <path d="M74 90 Q70 36 44 22 Q66 58 76 94 Z" />
            <path d="M76 92 Q104 40 132 42 Q104 70 80 98 Z" />
            <path d="M78 96 Q124 66 152 84 Q114 96 82 104 Z" />
          </g>
          <circle cx="66" cy="100" r="9" fill="#6f4f33" />
          <circle cx="82" cy="102" r="8" fill="#6f4f33" />
        </svg>
        <svg aria-hidden="true" className="cake-waves" viewBox="0 0 800 140" preserveAspectRatio="none">
          <rect x="0" y="34" width="800" height="106" fill="#3e6e7e" opacity="0.55" />
          <polygon className="cake-sun-path" points="368,38 432,38 478,140 322,140" fill="#ffd9a0" opacity="0.4" />
          <g fill="none" stroke="#fff6e8" strokeWidth="7" strokeLinecap="round" opacity="0.9">
            <path d="M-10 52 Q 120 28 250 52 T 520 52 T 810 48" />
            <path d="M-10 86 Q 140 64 280 86 T 580 84 T 810 82" opacity="0.65" />
            <path d="M-10 118 Q 160 100 320 118 T 660 116 T 810 114" opacity="0.4" />
          </g>
          {/* tiny sailboat bobbing on the horizon */}
          <g className="cake-sailboat">
            <polygon points="648,20 648,44 668,44" fill="#fff6e8" />
            <polygon points="644,28 644,44 630,44" fill="#e2604e" />
            <rect x="628" y="44" width="44" height="7" rx="3" fill="#6f4f33" />
          </g>
        </svg>
        <span aria-hidden="true" className="cake-foam foam-one" />
        <span aria-hidden="true" className="cake-foam foam-two" />

        <div className="cake-session-copy">
          <p className="kicker">The sun is up — and so is the cake</p>
          <h2 id="wish-heading" tabIndex={-1} className="wish-heading cake-heading">
            {content.finalWish.heading},{" "}
            <span className="wish-name">{content.recipientName}</span>!
          </h2>
          <p className="cake-intro">
            We saved you the best seat on the beach — sunrise, sea breeze, and a cake
            with your name on it. Make a wish, then cut it like you mean it.
          </p>
        </div>

        <div className="cake-stage">
          {/* bobbing balloons at the far edges of the stage */}
          <svg aria-hidden="true" className="cake-balloons" viewBox="0 0 400 210">
            <g className="balloon-float balloon-a">
              <ellipse cx="38" cy="58" rx="30" ry="38" fill="#e2604e" />
              <ellipse cx="27" cy="42" rx="9" ry="15" fill="#ffffff" opacity="0.35" />
              <polygon points="33,96 43,96 38,106" fill="#c4493a" />
              <path d="M38 106 q-9 18 2 34 q9 13 1 28" fill="none" stroke="#47597a" strokeWidth="2.5" />
            </g>
            <g className="balloon-float balloon-b">
              <ellipse cx="362" cy="48" rx="27" ry="34" fill="#3e6e7e" />
              <ellipse cx="353" cy="34" rx="8" ry="13" fill="#ffffff" opacity="0.35" />
              <polygon points="357,82 367,82 362,92" fill="#33506e" />
              <path d="M362 92 q9 18 -2 34 q-9 13 -1 28" fill="none" stroke="#47597a" strokeWidth="2.5" />
            </g>
          </svg>
          {/* beach umbrella stuck in the sand, stage left */}
          <svg aria-hidden="true" className="cake-umbrella" viewBox="0 0 160 150">
            <line x1="80" y1="62" x2="86" y2="146" stroke="#6f4f33" strokeWidth="6" strokeLinecap="round" />
            <line x1="80" y1="16" x2="80" y2="6" stroke="#6f4f33" strokeWidth="4" strokeLinecap="round" />
            <path d="M8 80 Q80 6 152 80 Q136 67 120 80 Q104 67 88 80 Q72 67 56 80 Q40 67 24 80 Q14 70 8 80 Z" fill="#e2604e" />
            <g fill="none" stroke="#fff6e8" strokeWidth="7" opacity="0.85">
              <path d="M80 18 Q62 46 56 78" />
              <path d="M80 18 Q98 46 104 78" />
            </g>
          </svg>
          <span aria-hidden="true" className="cake-sparkle" style={{ left: "21%", top: "16%", fontSize: "1.3rem", animationDelay: "0s" }}>✦</span>
          <span aria-hidden="true" className="cake-sparkle" style={{ left: "77%", top: "22%", fontSize: "1.1rem", animationDelay: "-0.7s" }}>✦</span>
          <span aria-hidden="true" className="cake-sparkle" style={{ left: "29%", top: "52%", fontSize: "1rem", animationDelay: "-1.3s" }}>✦</span>
          <span aria-hidden="true" className="cake-sparkle" style={{ left: "71%", top: "58%", fontSize: "1.25rem", animationDelay: "-1.8s" }}>✦</span>
          <span aria-hidden="true" className="cake-sparkle" style={{ left: "49%", top: "6%", fontSize: "1rem", animationDelay: "-0.4s" }}>✦</span>
          {cut ? (
            <div aria-hidden="true" className="cake-confetti">
              {confetti.map((piece, i) => (
                <span
                  key={i}
                  style={{
                    left: `${piece.left}%`,
                    top: `${piece.top}%`,
                    width: piece.width,
                    height: piece.height,
                    backgroundColor: piece.color,
                    animationDelay: `${piece.delay}s`,
                  }}
                />
              ))}
            </div>
          ) : null}
          <svg
            className="cake-art"
            viewBox="0 0 400 315"
            role="img"
            aria-label={
              cut
                ? "A two-tier birthday cake cut in two, candles blown out, at a beach sunrise"
                : "A two-tier birthday cake with five lit candles at a beach sunrise"
            }
          >
            {/* plate */}
            <ellipse cx="200" cy="276" rx="160" ry="20" fill="#1e3350" opacity="0.14" />
            <ellipse cx="200" cy="266" rx="152" ry="19" fill="#fffdf6" stroke="#d9b98a" strokeWidth="3" />
            <ellipse cx="200" cy="263" rx="116" ry="12" fill="#f7ecd2" />

            {/* left half */}
            <g className="cake-half cake-half-left">
              <path d="M68 212 Q68 200 80 200 H200 V246 Q200 258 188 258 H80 Q68 258 68 246 Z" fill="#f6dcb4" />
              <path d="M112 152 Q112 140 124 140 H200 V188 Q200 200 188 200 H124 Q112 200 112 188 Z" fill="#ffe9d2" />
              <g className="cake-inner">
                <rect x="193" y="200" width="7" height="58" fill="#fff6e3" />
                <rect x="193" y="224" width="7" height="9" fill="#c4493a" />
                <rect x="193" y="140" width="7" height="60" fill="#fff6e3" />
                <rect x="193" y="166" width="7" height="8" fill="#c4493a" />
              </g>
              <path d="M68 212 Q68 200 80 200 H200 V213 H186 Q180 225 172 213 H154 Q148 226 140 213 H120 Q114 222 108 213 H68 Z" fill="#e2604e" />
              <path d="M112 154 Q112 140 124 140 H200 V152 H176 Q170 161 164 152 H146 Q140 160 134 152 H112 Z" fill="#f28a76" />
              {/* candles */}
              <g>
                <rect x="138.5" y="112" width="7" height="28" rx="3" fill="#3e6e7e" />
                <line x1="142" y1="112" x2="142" y2="104" stroke="#6f4f33" strokeWidth="2" />
                <g className="candle-flame">
                  <path d="M142 88 q7 9 0 16 q-7 -7 0 -16 Z" fill="#ffcf6e" />
                  <ellipse cx="142" cy="99" rx="2.6" ry="5" fill="#fff3c4" />
                </g>
                <path className="candle-smoke" d="M142 84 q-4 -6 0 -11 q4 -5 1 -10" />
              </g>
              <g>
                <rect x="168.5" y="112" width="7" height="28" rx="3" fill="#e2604e" />
                <line x1="172" y1="112" x2="172" y2="104" stroke="#6f4f33" strokeWidth="2" />
                <g className="candle-flame">
                  <path d="M172 88 q7 9 0 16 q-7 -7 0 -16 Z" fill="#ffcf6e" />
                  <ellipse cx="172" cy="99" rx="2.6" ry="5" fill="#fff3c4" />
                </g>
                <path className="candle-smoke" d="M172 84 q-4 -6 0 -11 q4 -5 1 -10" />
              </g>
              {/* shell decoration */}
              <g>
                <path d="M88 242 A16 16 0 0 1 120 242 Z" fill="#fff1dc" stroke="#c4493a" strokeWidth="2" />
                <g stroke="#c4493a" strokeWidth="2">
                  <line x1="104" y1="242" x2="92" y2="230" />
                  <line x1="104" y1="242" x2="104" y2="227" />
                  <line x1="104" y1="242" x2="116" y2="230" />
                </g>
              </g>
              <circle cx="142" cy="236" r="3.5" fill="#e2604e" />
              <circle cx="165" cy="245" r="3.5" fill="#3e6e7e" />
              <circle cx="183" cy="232" r="3.5" fill="#d9a03f" />
            </g>

            {/* right half */}
            <g className="cake-half cake-half-right">
              <path d="M200 200 H320 Q332 200 332 212 V246 Q332 258 320 258 H200 Z" fill="#f6dcb4" />
              <path d="M200 140 H276 Q288 140 288 152 V188 Q288 200 276 200 H200 Z" fill="#ffe9d2" />
              <g className="cake-inner">
                <rect x="200" y="200" width="7" height="58" fill="#fff6e3" />
                <rect x="200" y="224" width="7" height="9" fill="#c4493a" />
                <rect x="200" y="140" width="7" height="60" fill="#fff6e3" />
                <rect x="200" y="166" width="7" height="8" fill="#c4493a" />
              </g>
              <path d="M200 200 H320 Q332 200 332 212 V213 H292 Q286 222 280 213 H260 Q254 226 246 213 H228 Q222 224 214 213 H200 Z" fill="#e2604e" />
              <path d="M200 140 H276 Q288 140 288 152 V152 H266 Q260 160 254 152 H236 Q230 161 224 152 H200 Z" fill="#f28a76" />
              {/* centre candle rides with the right half */}
              <g>
                <rect x="196.5" y="108" width="7" height="32" rx="3" fill="#d9a03f" />
                <line x1="200" y1="108" x2="200" y2="100" stroke="#6f4f33" strokeWidth="2" />
                <g className="candle-flame">
                  <path d="M200 84 q7 9 0 16 q-7 -7 0 -16 Z" fill="#ffcf6e" />
                  <ellipse cx="200" cy="95" rx="2.6" ry="5" fill="#fff3c4" />
                </g>
                <path className="candle-smoke" d="M200 80 q-4 -6 0 -11 q4 -5 1 -10" />
              </g>
              <g>
                <rect x="224.5" y="112" width="7" height="28" rx="3" fill="#3e6e7e" />
                <line x1="228" y1="112" x2="228" y2="104" stroke="#6f4f33" strokeWidth="2" />
                <g className="candle-flame">
                  <path d="M228 88 q7 9 0 16 q-7 -7 0 -16 Z" fill="#ffcf6e" />
                  <ellipse cx="228" cy="99" rx="2.6" ry="5" fill="#fff3c4" />
                </g>
                <path className="candle-smoke" d="M228 84 q-4 -6 0 -11 q4 -5 1 -10" />
              </g>
              <g>
                <rect x="254.5" y="112" width="7" height="28" rx="3" fill="#e2604e" />
                <line x1="258" y1="112" x2="258" y2="104" stroke="#6f4f33" strokeWidth="2" />
                <g className="candle-flame">
                  <path d="M258 88 q7 9 0 16 q-7 -7 0 -16 Z" fill="#ffcf6e" />
                  <ellipse cx="258" cy="99" rx="2.6" ry="5" fill="#fff3c4" />
                </g>
                <path className="candle-smoke" d="M258 84 q-4 -6 0 -11 q4 -5 1 -10" />
              </g>
              {/* starfish decoration */}
              <polygon
                points="292,215 296.5,228 310,229 300,237.5 303.5,250 292,243 280.5,250 284,237.5 274,229 287.5,228"
                fill="#f2a988"
                stroke="#c4493a"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="238" cy="238" r="3.5" fill="#e2604e" />
              <circle cx="262" cy="246" r="3.5" fill="#3e6e7e" />
              <circle cx="218" cy="230" r="3.5" fill="#d9a03f" />
            </g>

            {/* knife */}
            <g transform="translate(302 78) rotate(36)">
              <g className="cake-knife-move">
                <rect x="-6" y="-40" width="12" height="32" rx="6" fill="#6f4f33" />
                <circle cx="0" cy="-28" r="2.4" fill="#d9b98a" />
                <path d="M-7 -10 H7 L4 66 Q0 75 -4 66 Z" fill="#d7e0ea" stroke="#8fa3b8" strokeWidth="2" strokeLinejoin="round" />
              </g>
            </g>
          </svg>
        </div>

        <p className="cake-status" role="status" aria-live="polite">
          {cut
            ? `Happy Birthday, ${content.recipientName}! The candles are out, the sun is up — may every wish in those eight letters find its way to you this year.`
            : "The candles are lit and the sea is listening. Whenever you're ready, Sound…"}
        </p>

        <button
          type="button"
          className="cake-cut-button"
          onClick={handleCakeButton}
          aria-pressed={cut}
        >
          {cut ? "Light the candles again" : `Cut the cake, ${content.recipientName}`}
        </button>
        {playing ? (
          <p className="cake-tune-note">
            ♪ Happy Birthday is playing — sing along!{" "}
            <button type="button" className="cake-stop-tune" onClick={stopTune}>
              stop the tune
            </button>
          </p>
        ) : (
          <p className="cake-tune-note">♪ turn the sound on for the tune</p>
        )}
      </div>

      <div className="wish-card">
        <span aria-hidden="true" className="wish-tape tape-left" />
        <span aria-hidden="true" className="wish-tape tape-right" />
        <p className="kicker">One last, slightly unhinged wish</p>
        {content.finalWish.paragraphs.map((paragraph, i) => (
          <p key={i} className="wish-paragraph">
            {paragraph}
          </p>
        ))}

        <p className="wish-signoff">{content.finalWish.signOff}</p>
        {/* Names only, scattered like they signed the card wherever they
            happened to be sitting — no signatures, no neat order. */}
        <ul
          className="wish-signatures"
          aria-label={`Signed by ${content.letters.map((letter) => letter.friendName.split(" ")[0]).join(", ")}`}
        >
          {content.letters.map((letter, i) => {
            const scatter = SIGNATURE_SCATTER[i % SIGNATURE_SCATTER.length];
            return (
              <li
                key={letter.id}
                className="wish-signature-item"
                style={{ transform: `rotate(${scatter.rotate}) translateY(${scatter.y})` }}
              >
                <span className="wish-signature" style={{ fontSize: scatter.size }}>
                  {letter.friendName.split(" ")[0]}
                </span>
              </li>
            );
          })}
        </ul>
        <a className="wish-back-link" href="#letters">
          ← Back to the box of letters
        </a>
      </div>
    </section>
  );
}
