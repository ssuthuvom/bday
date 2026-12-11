import type { BirthdayContent, BirthdayLetter } from "../content/birthday-content";

export const EXPECTED_LETTER_COUNT = 8;
export const EXPECTED_THING_COUNT = 0;

export interface NumberedThing {
  /** 1-based number across the whole box, in letter order. */
  number: number;
  letterId: string;
  friendName: string;
  signature: string;
  text: string;
}

/** Flatten every letter's `things` into one numbered list (retired: normally empty). */
export function numberThings(letters: BirthdayLetter[]): NumberedThing[] {
  const numbered: NumberedThing[] = [];
  for (const letter of letters) {
    for (const text of letter.things) {
      numbered.push({
        number: numbered.length + 1,
        letterId: letter.id,
        friendName: letter.friendName,
        signature: letter.signature,
        text,
      });
    }
  }
  return numbered;
}

/** The things belonging to one letter, with their global numbers. */
export function thingsForLetter(
  letterId: string,
  all: NumberedThing[],
): NumberedThing[] {
  return all.filter((thing) => thing.letterId === letterId);
}

/**
 * True once every distinct letter has been opened at least once.
 * Reopening a letter never changes this — membership is by letter id.
 */
export function isWishUnlocked(
  readIds: string[],
  letters: BirthdayLetter[],
): boolean {
  if (letters.length === 0) return false;
  const read = new Set(readIds);
  return letters.every((letter) => read.has(letter.id));
}

/** Human-readable content problems, shown as a friendly banner if the file is edited badly. */
export function findContentProblems(content: BirthdayContent): string[] {
  const problems: string[] = [];
  const { letters } = content;

  if (!content.recipientName.trim()) {
    problems.push("Add her name as `recipientName` in src/content/birthday-content.ts.");
  }
  if (letters.length !== EXPECTED_LETTER_COUNT) {
    problems.push(
      `There must be exactly ${EXPECTED_LETTER_COUNT} letters — there are currently ${letters.length}.`,
    );
  }

  const ids = letters.map((letter) => letter.id);
  const duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (duplicateIds.length > 0) {
    problems.push(`Letter ids must be unique. Duplicates: ${[...new Set(duplicateIds)].join(", ")}.`);
  }

  letters.forEach((letter, index) => {
    const label = letter.friendName?.trim() || `letter ${index + 1}`;
    if (!letter.friendName.trim()) problems.push(`Letter ${index + 1} is missing a friendName.`);
    if (!letter.signature.trim()) problems.push(`${label} is missing a signature.`);
    if (!letter.greeting.trim()) problems.push(`${label} is missing a greeting.`);
    const hasParagraphs = letter.paragraphs.some((p) => p.trim());
    const hasBullets = (letter.bullets ?? []).some((b) => b.trim());
    if (!hasParagraphs && !hasBullets) {
      problems.push(`${label} needs a note: add paragraphs[] and/or bullets[].`);
    }
    if (letter.paragraphs.some((p) => !p.trim()) || (letter.bullets ?? []).some((b) => !b.trim())) {
      problems.push(`${label} has an empty entry in paragraphs[]/bullets[].`);
    }
    if (letter.things.some((thing) => !thing.trim())) {
      problems.push(`${label} has an empty entry in things[].`);
    }
  });

  const thingCount = letters.reduce((total, letter) => total + letter.things.length, 0);
  if (thingCount !== EXPECTED_THING_COUNT) {
    problems.push(
      `There must be exactly ${EXPECTED_THING_COUNT} things in total across all letters — there are currently ${thingCount}. Add or remove entries in the things[] lists.`,
    );
  }

  if (
    content.finalWish.paragraphs.length === 0 ||
    content.finalWish.paragraphs.some((p) => !p.trim())
  ) {
    problems.push("The final birthday wish (finalWish.paragraphs) needs at least one paragraph.");
  }

  return problems;
}
