import type { BirthdayContent } from "../content/birthday-content";
import type { NumberedThing } from "../lib/letters";

export default function WishReveal({
  content,
  things,
  readCount,
  unlocked,
}: {
  content: BirthdayContent;
  things: NumberedThing[];
  readCount: number;
  unlocked: boolean;
}) {
  const total = content.letters.length;

  if (!unlocked) {
    return (
      <section id="wish" aria-labelledby="wish-locked-heading" className="wish-section">
        <div className="wish-locked">
          <p className="kicker">One last thing — sealed</p>
          <h2 id="wish-locked-heading" className="wish-locked-title">
            A birthday card is still sealed
          </h2>
          <p className="wish-locked-copy">
            Open all nine letters — in any order — and this card unlocks itself.{" "}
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
            {readCount} of {total} letters opened. Open all nine to unlock the birthday card.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="wish" aria-labelledby="wish-heading" className="wish-section">
      <div className="wish-card">
        <span aria-hidden="true" className="wish-tape tape-left" />
        <span aria-hidden="true" className="wish-tape tape-right" />
        <p className="kicker">You opened every envelope</p>
        <h2 id="wish-heading" tabIndex={-1} className="wish-heading">
          {content.finalWish.heading},{" "}
          <span className="wish-name">{content.recipientName}</span>!
        </h2>

        {content.finalWish.paragraphs.map((paragraph, i) => (
          <p key={i} className="wish-paragraph">
            {paragraph}
          </p>
        ))}

        <div className="wish-things">
          <h3 className="wish-things-title">And, for the record — the ten things</h3>
          <ol className="wish-things-list">
            {things.map((thing) => (
              <li key={thing.number} className="wish-thing">
                <span className="thing-number" aria-hidden="true">
                  {thing.number}
                </span>
                <span>
                  {thing.text}
                  <span className="wish-thing-from"> — {thing.signature}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <p className="wish-signoff">{content.finalWish.signOff}</p>
        <ul className="wish-signatures" aria-label="Signed by all nine friends">
          {content.letters.map((letter) => (
            <li key={letter.id} className="wish-signature-item">
              <span className="wish-signature">{letter.signature}</span>
              {letter.friendName !== letter.signature ? (
                <span className="wish-signature-name">{letter.friendName}</span>
              ) : null}
            </li>
          ))}
        </ul>
        <a className="wish-back-link" href="#letters">
          ← Back to the box of letters
        </a>
      </div>
    </section>
  );
}
