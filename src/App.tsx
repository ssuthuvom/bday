import { useMemo, useState } from "react";
import beachPhoto from "./assets/beach-sunset.jpeg";
import cafePhoto from "./assets/cafe.jpeg";
import cinemaPhoto from "./assets/cinema-matching.jpeg";
import damPhoto from "./assets/dam-selfie.jpeg";
import playgroundPhoto from "./assets/playground.jpeg";
import butterflyPhoto from "./assets/solo.jpeg";
import soloPhoto from "./assets/sound-solo.jpeg";
import Envelope from "./components/Envelope";
import LetterDialog from "./components/LetterDialog";
import Polaroid from "./components/Polaroid";
import WishReveal from "./components/WishReveal";
import { birthdayContent } from "./content/birthday-content";
import { useReadProgress } from "./hooks/useReadProgress";
import { findContentProblems, isWishUnlocked, numberThings } from "./lib/letters";

/** Extra real photos for the snapshot strip below the hero (the hero itself
 *  uses the solo portrait on top, plus the beach, cinema, butterfly-mural
 *  solo and cafe group shots underneath). */
const SNAPSHOTS = [
  { src: damPhoto, caption: "hill views & big smiles", tilt: "tilt-l", alt: "Group selfie on a walkway with green hills behind them, everyone smiling at the camera" },
  { src: playgroundPhoto, caption: "us, being us", tilt: "tilt-r", alt: "Group selfie in a park playground with climbing frames behind them" },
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
          <p className="kicker">A birthday, in eight envelopes · ten things</p>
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
            eight letters · ten things we “hate” · one wish
          </p>
        </div>

        <div className="hero-photo-wrap">
          {/* Her individual portrait sits on top, largest and in front;
              the two best group shots overlap underneath it. */}
          <Polaroid
            caption="the birthday girl ♡"
            tiltClass="tilt-l2"
            className="hero-polaroid-main"
          >
            <img
              className="hero-photo hero-photo-main"
              src={soloPhoto}
              alt="Sound smiling over her shoulder in a pink outfit, standing in front of green leaves"
              loading="eager"
            />
          </Polaroid>
          <div className="hero-photo-row">
            <Polaroid caption="golden hour, with us" tiltClass="tilt-l" className="hero-polaroid-secondary">
              <img
                className="hero-photo hero-photo-beach"
                src={beachPhoto}
                alt="Friends taking a selfie together on a rocky shore at sunset, pink-orange sky over the sea"
                loading="lazy"
              />
            </Polaroid>
            <Polaroid caption="matching edition ♡" tiltClass="tilt-r" className="hero-polaroid-secondary">
              <img
                className="hero-photo hero-photo-cinema"
                src={cinemaPhoto}
                alt="Friends in matching white t-shirts smiling and flashing peace signs indoors"
                loading="lazy"
              />
            </Polaroid>
          </div>
          <div className="hero-photo-row hero-photo-row-2">
            <Polaroid caption="wings out, always ♡" tiltClass="tilt-r" className="hero-polaroid-secondary">
              <img
                className="hero-photo hero-photo-butterfly"
                src={butterflyPhoto}
                alt="Sound standing smiling in front of a colourful butterfly-wing mural"
                loading="lazy"
              />
            </Polaroid>
            <Polaroid caption="good chats, better snacks" tiltClass="tilt-l" className="hero-polaroid-secondary">
              <img
                className="hero-photo hero-photo-cafe"
                src={cafePhoto}
                alt="Friends sitting around a cafe table outdoors, smiling at the camera, one holding a red rose"
                loading="lazy"
              />
            </Polaroid>
          </div>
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
                <img className="hero-photo snapshot-photo" src={snapshot.src} alt={snapshot.alt} loading="lazy" />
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
              Eight envelopes, one from each of us
            </h2>
            <p className="box-intro">
              Open them in any order — the last one matters less than the fact that you opened
              them all. Hidden inside: eight notes and the ten things we&apos;d never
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
      <WishReveal content={content} readCount={readCount} unlocked={unlocked} />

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
