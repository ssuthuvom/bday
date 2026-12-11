import { useId } from "react";

export type SceneKind = "porch" | "bikes" | "shore" | "pier" | "bonfire";

/**
 * Small original SVG scenes used in place of photographs inside the
 * taped Polaroids. Flat, sun-faded and warm — no film stills, no
 * cast imagery, and the app builds fully offline.
 */
export default function SceneArt({
  kind,
  label,
}: {
  kind: SceneKind;
  label: string;
}) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (name: string) => `${rawId}-${name}`;

  return (
    <svg
      className="scene-art"
      viewBox="0 0 800 800"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7cfa0" />
          <stop offset="45%" stopColor="#f2a988" />
          <stop offset="100%" stopColor="#e8836b" />
        </linearGradient>
        <linearGradient id={g("dusk")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c4160" />
          <stop offset="55%" stopColor="#7a6a8a" />
          <stop offset="100%" stopColor="#e8956d" />
        </linearGradient>
        <linearGradient id={g("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fb3b8" />
          <stop offset="100%" stopColor="#3e6e7e" />
        </linearGradient>
        <linearGradient id={g("sand")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3dfba" />
          <stop offset="100%" stopColor="#e8c99a" />
        </linearGradient>
      </defs>

      {kind === "porch" && (
        <g>
          <rect width="800" height="800" fill={`url(#${g("sky")})`} />
          <circle cx="585" cy="300" r="105" fill="#ffe3ae" opacity="0.95" />
          <circle cx="585" cy="300" r="150" fill="#ffe3ae" opacity="0.25" />
          <rect y="380" width="800" height="150" fill={`url(#${g("sea")})`} />
          <rect y="520" width="800" height="90" fill={`url(#${g("sand")})`} />
          {/* porch boards */}
          <polygon points="0,800 800,800 640,610 160,610" fill="#a67c52" />
          <polygon points="0,800 800,800 640,610 160,610" fill="#8a6544" opacity="0.35" />
          <g stroke="#6f4f33" strokeWidth="5" opacity="0.6">
            <line x1="210" y1="610" x2="60" y2="800" />
            <line x1="340" y1="610" x2="270" y2="800" />
            <line x1="470" y1="610" x2="460" y2="800" />
            <line x1="600" y1="610" x2="660" y2="800" />
          </g>
          {/* house wall, left */}
          <rect x="0" y="0" width="150" height="610" fill="#f6ecd7" />
          <g stroke="#d9c8a8" strokeWidth="4">
            <line x1="0" y1="90" x2="150" y2="90" />
            <line x1="0" y1="180" x2="150" y2="180" />
            <line x1="0" y1="270" x2="150" y2="270" />
            <line x1="0" y1="360" x2="150" y2="360" />
            <line x1="0" y1="450" x2="150" y2="450" />
            <line x1="0" y1="540" x2="150" y2="540" />
          </g>
          <rect x="42" y="150" width="66" height="110" rx="6" fill="#33506e" />
          {/* railing */}
          <g fill="#f6ecd7">
            <rect x="160" y="470" width="14" height="140" />
            <rect x="320" y="470" width="14" height="140" />
            <rect x="480" y="470" width="14" height="140" />
            <rect x="640" y="470" width="14" height="140" />
            <rect x="155" y="458" width="510" height="16" rx="7" />
          </g>
          {/* two wicker chairs: slatted backs, seats, legs */}
          <g>
            <rect x="232" y="492" width="116" height="96" rx="18" fill="#7c4a2d" />
            <rect x="452" y="487" width="116" height="98" rx="18" fill="#7c4a2d" />
            <g stroke="#c99a63" strokeWidth="7" strokeLinecap="round">
              <line x1="252" y1="510" x2="252" y2="568" /><line x1="278" y1="508" x2="278" y2="570" />
              <line x1="304" y1="508" x2="304" y2="570" /><line x1="330" y1="510" x2="330" y2="568" />
              <line x1="472" y1="505" x2="472" y2="565" /><line x1="498" y1="503" x2="498" y2="567" />
              <line x1="524" y1="503" x2="524" y2="567" /><line x1="550" y1="505" x2="550" y2="565" />
            </g>
            <rect x="224" y="580" width="132" height="20" rx="9" fill="#5f3a22" />
            <rect x="444" y="578" width="132" height="20" rx="9" fill="#5f3a22" />
            <g stroke="#5f3a22" strokeWidth="10" strokeLinecap="round">
              <line x1="244" y1="598" x2="238" y2="622" /><line x1="336" y1="598" x2="342" y2="622" />
              <line x1="464" y1="596" x2="458" y2="620" /><line x1="556" y1="596" x2="562" y2="620" />
            </g>
          </g>
          {/* coral cushions + string lights */}
          <rect x="262" y="552" width="56" height="34" rx="8" fill="#e86a5a" transform="rotate(-6 290 569)" />
          <rect x="482" y="548" width="56" height="34" rx="8" fill="#e86a5a" transform="rotate(5 510 565)" />
          <path d="M150 300 Q 400 390 650 290" fill="none" stroke="#33506e" strokeWidth="4" />
          <g fill="#ffdf9e">
            <circle cx="250" cy="335" r="9" /><circle cx="350" cy="355" r="9" />
            <circle cx="450" cy="350" r="9" /><circle cx="555" cy="325" r="9" />
          </g>
          {/* dune grass */}
          <g stroke="#8a9a5b" strokeWidth="6" strokeLinecap="round" fill="none">
            <path d="M680 610 q10 -70 -14 -110" /><path d="M712 610 q26 -60 6 -105" />
            <path d="M740 610 q34 -55 24 -95" />
          </g>
        </g>
      )}

      {kind === "bikes" && (
        <g>
          <rect width="800" height="800" fill={`url(#${g("sky")})`} />
          <circle cx="640" cy="180" r="80" fill="#ffe3ae" opacity="0.9" />
          <rect y="430" width="800" height="370" fill={`url(#${g("sand")})`} />
          {/* boardwalk fence */}
          <g fill="#8a6544">
            {[60, 170, 280, 390, 500, 610, 720].map((x) => (
              <rect key={x} x={x} y="330" width="26" height="300" rx="6" />
            ))}
            <rect x="20" y="380" width="760" height="22" rx="8" />
            <rect x="20" y="500" width="760" height="18" rx="8" />
          </g>
          {/* surfboards */}
          <ellipse cx="118" cy="500" rx="42" ry="150" fill="#e86a5a" transform="rotate(10 118 500)" />
          <ellipse cx="650" cy="500" rx="42" ry="150" fill="#3e6e7e" transform="rotate(-9 650 500)" />
          {/* bicycle */}
          <g stroke="#243b57" strokeWidth="11" fill="none" strokeLinecap="round">
            <circle cx="300" cy="610" r="82" />
            <circle cx="520" cy="610" r="82" />
            <path d="M300 610 L395 500 L520 610 L410 610 L395 500" />
            <path d="M520 610 L540 500" />
          </g>
          <line x1="365" y1="488" x2="420" y2="488" stroke="#243b57" strokeWidth="12" strokeLinecap="round" />
          <path d="M530 480 q34 -18 44 8" fill="none" stroke="#243b57" strokeWidth="11" strokeLinecap="round" />
          <rect x="352" y="468" width="76" height="16" rx="8" fill="#243b57" />
          {/* basket with flowers */}
          <polygon points="545,520 615,520 600,580 560,580" fill="#c99a63" />
          <g fill="#e86a5a"><circle cx="565" cy="512" r="13" /><circle cx="590" cy="505" r="13" /><circle cx="608" cy="515" r="12" /></g>
          {/* long shadows */}
          <polygon points="230,700 610,700 700,760 170,760" fill="#d9b98a" opacity="0.8" />
        </g>
      )}

      {kind === "shore" && (
        <g>
          <rect width="800" height="800" fill={`url(#${g("sky")})`} />
          <circle cx="400" cy="270" r="95" fill="#ffe3ae" opacity="0.95" />
          <rect y="360" width="800" height="200" fill={`url(#${g("sea")})`} />
          <rect y="545" width="800" height="255" fill={`url(#${g("sand")})`} />
          {/* wave foam curls */}
          <g fill="none" stroke="#fff6e8" strokeWidth="14" strokeLinecap="round" opacity="0.9">
            <path d="M-10 540 Q 120 500 250 540 T 520 540 T 810 535" />
            <path d="M-10 470 Q 150 440 300 468 T 630 465 T 810 460" opacity="0.55" />
            <path d="M-10 405 Q 180 380 340 402 T 810 398" opacity="0.35" />
          </g>
          {/* sun path on water */}
          <polygon points="360,370 440,370 520,560 290,560" fill="#ffd9a0" opacity="0.35" />
          {/* shells */}
          <g>
            <ellipse cx="190" cy="660" rx="34" ry="24" fill="#f4a988" />
            <ellipse cx="610" cy="700" rx="38" ry="27" fill="#e86a5a" />
            <path d="M560 650 q40 -34 80 0 q-40 18 -80 0" fill="#fff1dc" />
            <circle cx="420" cy="640" r="12" fill="#d9b98a" />
            <circle cx="470" cy="690" r="9" fill="#c9a06b" />
          </g>
          {/* footprints */}
          <g fill="#d9b98a" opacity="0.9">
            <ellipse cx="300" cy="600" rx="16" ry="26" transform="rotate(18 300 600)" />
            <ellipse cx="345" cy="655" rx="16" ry="26" transform="rotate(-14 345 655)" />
            <ellipse cx="292" cy="712" rx="16" ry="26" transform="rotate(15 292 712)" />
          </g>
        </g>
      )}

      {kind === "pier" && (
        <g>
          <rect width="800" height="800" fill={`url(#${g("sky")})`} />
          <circle cx="400" cy="355" r="85" fill="#ffdf9e" />
          <rect y="430" width="800" height="370" fill={`url(#${g("sea")})`} />
          <polygon points="350,440 450,440 560,800 250,800" fill="#ffd9a0" opacity="0.3" />
          {/* pier deck receding */}
          <polygon points="330,800 470,800 440,430 362,430" fill="#5f3a22" />
          <polygon points="330,800 470,800 440,430 362,430" fill="#7c4a2d" opacity="0.55" />
          <g stroke="#4a2d18" strokeWidth="6">
            <line x1="344" y1="700" x2="456" y2="700" />
            <line x1="354" y1="600" x2="446" y2="600" />
            <line x1="362" y1="510" x2="438" y2="510" />
          </g>
          {/* pilings */}
          <g fill="#4a2d18">
            <rect x="318" y="560" width="22" height="240" />
            <rect x="462" y="560" width="22" height="240" />
            <rect x="350" y="470" width="16" height="160" />
            <rect x="436" y="470" width="16" height="160" />
          </g>
          {/* lamp posts + string lights */}
          <g stroke="#33200f" strokeWidth="8">
            <line x1="352" y1="430" x2="352" y2="330" />
            <line x1="450" y1="430" x2="450" y2="330" />
          </g>
          <path d="M352 332 Q 401 375 450 332" fill="none" stroke="#33200f" strokeWidth="4" />
          <g fill="#ffdf9e">
            <circle cx="352" cy="322" r="13" /><circle cx="450" cy="322" r="13" />
            <circle cx="378" cy="352" r="8" /><circle cx="401" cy="360" r="8" /><circle cx="424" cy="352" r="8" />
          </g>
          {/* birds */}
          <g fill="none" stroke="#33506e" strokeWidth="5" strokeLinecap="round">
            <path d="M150 200 q22 -18 44 0 q22 -18 44 0" />
            <path d="M560 150 q18 -14 36 0 q18 -14 36 0" />
          </g>
        </g>
      )}

      {kind === "bonfire" && (
        <g>
          <rect width="800" height="800" fill={`url(#${g("dusk")})`} />
          <g fill="#fff6e8">
            {[
              [90, 90], [220, 60], [330, 120], [520, 80], [650, 130], [720, 60], [150, 210], [600, 220],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" opacity="0.85" />
            ))}
          </g>
          <circle cx="660" cy="170" r="42" fill="#ffe9c4" />
          <rect y="560" width="800" height="240" fill="#4c3a33" />
          <rect y="540" width="800" height="34" fill={`url(#${g("sand")})`} opacity="0.8" />
          {/* picnic blanket */}
          <polygon points="120,800 560,800 610,640 190,640" fill="#b8503f" />
          <g stroke="#f3dfba" strokeWidth="7" opacity="0.75">
            <line x1="240" y1="650" x2="200" y2="800" />
            <line x1="360" y1="650" x2="340" y2="800" />
            <line x1="480" y1="650" x2="480" y2="800" />
          </g>
          {/* cake */}
          <g>
            <rect x="180" y="672" width="120" height="52" rx="8" fill="#fff1dc" />
            <rect x="198" y="632" width="84" height="44" rx="8" fill="#f4c6a5" />
            <g stroke="#e86a5a" strokeWidth="5" strokeLinecap="round">
              <line x1="218" y1="632" x2="218" y2="612" />
              <line x1="240" y1="632" x2="240" y2="610" />
              <line x1="262" y1="632" x2="262" y2="612" />
            </g>
            <g fill="#ffcf6e">
              <ellipse cx="218" cy="604" rx="7" ry="11" />
              <ellipse cx="240" cy="602" rx="7" ry="11" />
              <ellipse cx="262" cy="604" rx="7" ry="11" />
            </g>
          </g>
          {/* bonfire */}
          <g>
            <ellipse cx="500" cy="700" rx="140" ry="30" fill="#33231d" />
            <g stroke="#5f3a22" strokeWidth="20" strokeLinecap="round">
              <line x1="430" y1="700" x2="560" y2="660" />
              <line x1="570" y1="700" x2="445" y2="665" />
              <line x1="500" y1="705" x2="500" y2="650" />
            </g>
            <path d="M465 665 q35 -95 10 -150 q55 45 50 100 q-4 45 -30 55 q25 -30 8 -62 q30 55 -10 85 q-28 20 -28 -28" fill="#f08a3c" />
            <path d="M482 668 q18 -55 4 -90 q32 30 26 62 q-4 28 -18 34 q10 -18 2 -34 q12 30 -4 44 q-12 10 -10 -16" fill="#ffcf6e" />
          </g>
          {/* sparks */}
          <g fill="#ffcf6e">
            <circle cx="455" cy="500" r="6" /><circle cx="520" cy="470" r="5" /><circle cx="490" cy="440" r="4" />
          </g>
        </g>
      )}
    </svg>
  );
}
