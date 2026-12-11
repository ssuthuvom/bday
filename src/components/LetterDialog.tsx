import { useCallback, useEffect, useRef } from "react";
import type { BirthdayLetter } from "../content/birthday-content";
import { thingsForLetter, type NumberedThing } from "../lib/letters";

interface LetterDialogProps {
  letters: BirthdayLetter[];
  things: NumberedThing[];
  openIndex: number | null;
  wishUnlocked: boolean;
  onNavigate: (index: number) => void;
  onClose: () => void;
  onGoToWish: () => void;
}

export default function LetterDialog({
  letters,
  things,
  openIndex,
  wishUnlocked,
  onNavigate,
  onClose,
  onGoToWish,
}: LetterDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returnFocusRef = useRef<Element | null>(null);

  const letter = openIndex !== null ? letters[openIndex] : undefined;
  const total = letters.length;
  const hasPrev = openIndex !== null && openIndex > 0;
  const hasNext = openIndex !== null && openIndex < total - 1;

  const handleNavigate = useCallback(
    (index: number) => {
      onNavigate(index);
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      // Move focus to the new letter's heading for keyboard / screen-reader users.
      requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
    },
    [onNavigate],
  );

  // Focus management, Escape, arrow keys, Tab trap, body scroll lock.
  useEffect(() => {
    if (!letter || openIndex === null) return;
    returnFocusRef.current =
      document.getElementById(`envelope-${letter.id}`) ?? document.activeElement;

    const previouslyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight" && hasNext) {
        event.preventDefault();
        handleNavigate(openIndex! + 1);
        return;
      }
      if (event.key === "ArrowLeft" && hasPrev) {
        event.preventDefault();
        handleNavigate(openIndex! - 1);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previouslyOverflow;
      const target = returnFocusRef.current;
      if (target instanceof HTMLElement) target.focus({ preventScroll: true });
    };
  }, [letter, openIndex, hasNext, hasPrev, handleNavigate, onClose]);

  if (!letter) return null;

  const myThings = thingsForLetter(letter.id, things);

  return (
    <div
      className="dialog-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="letter-dialog-heading"
        className="dialog-paper"
      >
        <div className="dialog-topbar">
          <p className="dialog-counter" aria-live="polite">
            Letter {(openIndex ?? 0) + 1} of {total} · from {letter.signature}
          </p>
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label={`Close letter from ${letter.signature} (Escape)`}
          >
            <span aria-hidden="true">×</span> Close
          </button>
        </div>

        <div ref={scrollRef} className="dialog-scroll">
          <article className="letter-sheet">
            <span aria-hidden="true" className="letter-postmark" />
            <h2
              id="letter-dialog-heading"
              ref={headingRef}
              tabIndex={-1}
              className="letter-greeting"
            >
              {letter.greeting}
            </h2>

            {/* The friend's full note — paragraphs rendered verbatim, in order. */}
            {letter.paragraphs.map((paragraph, i) => (
              <p key={i} className="letter-paragraph">
                {paragraph}
              </p>
            ))}

            {/* Bullet-format letters — shown verbatim as bullets, unnumbered. */}
            {letter.bullets && letter.bullets.length > 0 ? (
              <ul className="letter-bullets">
                {letter.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            ) : null}

            {myThings.length > 0 ? (
              <aside className="letter-things" aria-label={`Things ${letter.signature} claims to hate`}>
                <h3 className="letter-things-heading">
                  {myThings.length > 1 ? "Things I claim to hate" : "A thing I claim to hate"}
                  <span className="letter-things-sub"> (complaints we take back immediately)</span>
                </h3>
                <ol className="letter-things-list">
                  {myThings.map((thing) => (
                    <li key={thing.number} className="letter-thing">
                      <span className="thing-number" aria-label={`Thing number ${thing.number}`}>
                        {thing.number}
                      </span>
                      <span className="thing-text">{thing.text}</span>
                    </li>
                  ))}
                </ol>
              </aside>
            ) : null}

            <p className="letter-signoff">{letter.signOff ?? "With all my love,"}</p>
            <p className="letter-signature">{letter.signature}</p>
            {!letter.envelopeName && letter.friendName !== letter.signature ? (
              <p className="letter-friendname">{letter.friendName}</p>
            ) : null}
          </article>
        </div>

        <div className="dialog-nav">
          {wishUnlocked ? (
            <button
              type="button"
              className="dialog-wish-button"
              onClick={() => {
                onClose();
                onGoToWish();
              }}
            >
              ✦ Your birthday card is unlocked — see it ↓
            </button>
          ) : null}
          <div className="dialog-nav-row">
            <button
              type="button"
              className="nav-button nav-quiet"
              onClick={onClose}
              aria-label="Back to the box of letters"
            >
              ← Back to the box
            </button>
            <button
              type="button"
              className="nav-button"
              disabled={!hasPrev}
              onClick={() => handleNavigate((openIndex ?? 0) - 1)}
              aria-label="Previous letter (left arrow key)"
            >
              ← Previous
            </button>
            <button
              type="button"
              className="nav-button"
              disabled={!hasNext}
              onClick={() => handleNavigate((openIndex ?? 0) + 1)}
              aria-label="Next letter (right arrow key)"
            >
              Next →
            </button>
          </div>
          <p className="dialog-hint">
            Tip: use ← → arrow keys to move between letters, Esc to close.
          </p>
        </div>
      </div>
    </div>
  );
}
