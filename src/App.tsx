import { useMemo, useState } from "react";
import Envelope from "./components/Envelope";
import LetterDialog from "./components/LetterDialog";
import Polaroid from "./components/Polaroid";
import SceneArt from "./components/SceneArt";
import WishReveal from "./components/WishReveal";
import { birthdayContent } from "./content/birthday-content";
import { useReadProgress } from "./hooks/useReadProgress";
import { findContentProblems, isWishUnlocked, numberThings } from "./lib/letters";

const SNAPSHOTS = [
  { kind: "bikes" as const, caption: "the long way home", tilt: "tilt-l", label: "Illustration of two pastel bicycles leaning on a boardwalk fence at golden hour" },
  { kind: "shore" as const, caption: "low tide, high spirits", tilt: "tilt-r", label: "Illustration of waves washing over sand with shells at golden hour" },
  { kind: "pier" as const, caption: "one more sunset", tilt: "tilt-r2", label: "Illustration of a wooden pier with string lights at sunset" },
  { kind: "bonfire" as const, caption: "make a wish", tilt: "tilt-l2", label: "Illustration of a beach bonfire beside a birthday cake with lit candles at dusk" },
];

function scrollToId(id: string, focusId?: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (focusId) {
    // Wait for the scroll target to exist in layout, then move focus for keyboard users.
    requestAnimationFrame(() =>
      document.getElementById(focusId)?.focus({ preventScroll: true }),
    );
  }
}

export default function App() {
  const content = birthdayContent;
  const { letters } = content;
  const things = useMemo(() => numberThings(letters), [letters]);
  const problems = useMemo(() => findContentProblems(content), [content]);
  const { readIds, readCount, markRead, reset } = useReadProgress(letters);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const unlocked = isWishUnlocked(readIds, letters);

  const openLetter = (index: number) => {
    const letter = letters[index];
    if (!letter) return;
    markRead(letter.id); // distinct ids only — reopening never raises the count
    setOpenIndex(index);
  };

  const handleReset = () => {
    reset();
    setOpenIndex(null);
    scrollToId("letters", "letters-heading");
  };

  return (
    <main className="page">
      {problems.length > 0 ? (
        <div role="alert" className="content-alert">
          <p>
            <strong>The letters need a quick fix before this is party-ready:</strong>
          </p>
          <ul>
            {problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
          <p className="content-alert-hint">Edit src/content/birthday-content.ts — see the notes at the top of that file.</p>
        </div>
      ) : null}

      {/* ---------- 1 · THE ARRIVAL / SCRAPBOOK COVER ---------- */}
      <section className="hero" aria-labelledby="cover-title">
        <span aria-hidden="true" className="hero-sun" />
        <div className="hero-copy">
          <p className="kicker">A birthday, in nine envelopes · ten things</p>
          <h1 id="cover-title" className="cover-title">
            The Summer
            <span className="cover-title-line cover-title-indent">of You</span>
            <span className="cover-title-line">Turned Pretty</span>
          </h1>
          <p className="hero-for">
            for <span className="pencil-underline">{content.recipientName}</span>
          </p>
          <p className="hero-invitation">{content.heroInvitation}</p>
          <p className="hero-intro">{content.heroIntro}</p>
          <a
            className="cta-button"
            href="#letters"
            onClick={(event) => {
              event.preventDefault();
              scrollToId("letters", "letters-heading");
            }}
          >
            Open the box of letters <span aria-hidden="true" className="cta-arrow">↓</span>
          </a>
          <p className="hero-note" aria-hidden="true">
            nine letters · ten things we “hate” · one wish
          </p>
        </div>

        <div className="hero-photo-wrap">
          <Polaroid caption="golden hour, saved for you" tiltClass="tilt-r">
            <SceneArt
              kind="porch"
              label="Illustration of a weathered beach-house porch with wicker chairs overlooking dune grass and the sea at golden hour"
            />
          </Polaroid>
          <p aria-hidden="true" className="hero-photo-note">
            (go on, open slowly)
          </p>
        </div>
      </section>

      {/* ---------- SNAPSHOTS STRIP ---------- */}
      <section aria-label="Summer snapshots" className="snapshots">
        <ul className="snapshots-grid">
          {SNAPSHOTS.map((snapshot) => (
            <li key={snapshot.caption}>
              <Polaroid caption={snapshot.caption} tiltClass={snapshot.tilt}>
                <SceneArt kind={snapshot.kind} label={snapshot.label} />
              </Polaroid>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- 2 · THE LETTER BOX ---------- */}
      <section id="letters" className="box-section" aria-labelledby="letters-heading">
        <div className="box-heading-row">
          <div className="box-heading-copy">
            <p className="kicker">The box · delivered to the porch</p>
            <h2 id="letters-heading" tabIndex={-1} className="box-title">
              Nine envelopes, one from each of us
            </h2>
            <p className="box-intro">
              Open them in any order — the last one matters less than the fact that you opened
              them all. Hidden inside: nine notes and the ten things we&apos;d never
              actually change about you.
            </p>
          </div>
          <div className="progress-block">
            <p role="status" className="progress-text">
              {readCount} of {letters.length} letters opened
            </p>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={readCount}
              aria-valuemin={0}
              aria-valuemax={letters.length}
              aria-label={`${readCount} of ${letters.length} letters opened`}
            >
              <div className="progress-fill" style={{ width: `${(readCount / letters.length) * 100}%` }} />
            </div>
            {unlocked ? (
              <a
                className="progress-unlocked-link"
                href="#wish"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId("wish", "wish-heading");
                }}
              >
                ✦ Your birthday card is unlocked — see it ↓
              </a>
            ) : null}
          </div>
        </div>

        <div className="crate">
          <ul className="envelope-grid">
            {letters.map((letter, index) => (
              <li key={letter.id}>
                <Envelope
                  id={letter.id}
                  index={index}
                  recipientName={content.recipientName}
                  signature={letter.signature}
                  envelopeName={letter.envelopeName}
                  paper={letter.paper}
                  stamp={letter.stamp}
                  read={readIds.includes(letter.id)}
                  onOpen={() => openLetter(index)}
                />
              </li>
            ))}
          </ul>
        </div>
        <p className="box-footnote">
          every envelope is signed — your job is simply to open them all.
        </p>
      </section>

      {/* ---------- 4 · THE BIRTHDAY REVEAL ---------- */}
      <WishReveal content={content} things={things} readCount={readCount} unlocked={unlocked} />

      <footer className="page-footer">
        <p className="footer-hand">sealed with sand, salt and love</p>
        <button
          type="button"
          className="reset-button"
          onClick={handleReset}
          aria-label="Seal the letters again and clear saved progress"
        >
          Seal the letters again
        </button>
        <p className="footer-small">
          Progress is saved on this device, so the box waits exactly as you left it.
        </p>
      </footer>

      {/* ---------- 3 · A SINGLE OPEN LETTER ---------- */}
      <LetterDialog
        letters={letters}
        things={things}
        openIndex={openIndex}
        wishUnlocked={unlocked}
        onNavigate={openLetter}
        onClose={() => setOpenIndex(null)}
        onGoToWish={() => scrollToId("wish", "wish-heading")}
      />
    </main>
  );
}
