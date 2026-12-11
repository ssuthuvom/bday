/**
 * ============================================================
 *  THE SUMMER OF YOU TURNED PRETTY — ALL EDITABLE CONTENT
 * ============================================================
 *
 *  This is the ONLY file you need to edit to personalise the app.
 *
 *  HOW TO PERSONALISE
 *  ------------------
 *  1. `recipientName` — her name (shown on the cover and in the letters).
 *  2. `letters` — exactly EIGHT entries, one per friend / envelope.
 *     For each friend replace:
 *       - `friendName`  : her full name, written however you like.
 *       - `signature`   : how she signs inside the letter (handwriting).
 *       - `envelopeName`: optional name on the envelope front if it
 *                         differs from her inside signature
 *                         (e.g. envelope "Joshna", signed "El").
 *       - `greeting`    : the opening line of her letter, exactly as sent.
 *       - `signOff`     : her closing line before the signature
 *                         (defaults to "With all my love,").
 *       - `paragraphs`  : her personal note. Each string is ONE
 *                         paragraph and is shown exactly as written, in
 *                         order, with its paragraph breaks preserved.
 *       - `bullets`     : optional bullet-point lines of her note (shown
 *                         verbatim as bullets, unnumbered) — use this
 *                         when she sends her letter in bullet format.
 *       - `things`      : her "complaint that turns into a compliment"
 *                         entries (see THE TEN THINGS below).
 *       - `id`          : a unique short slug with no spaces ("joshna").
 *                         Keep it stable — saved progress is keyed by it.
 *       - `paper`/`stamp`: optional look of her envelope. Leave as-is
 *                         unless you want a different colour / stamp.
 *  3. `finalWish` — the birthday card unlocked after all eight letters.
 *
 *  THE TEN THINGS
 *  --------------
 *  Across the eight letters there must be exactly TEN entries in the
 *  `things` arrays in total (one friend below has two, the rest one).
 *  They are numbered 1–10 automatically, in letter order, on the page —
 *  you never type the numbers yourself. Each entry is one short,
 *  playful complaint that turns into a sincere reason she is loved,
 *  for example:
 *    "I hate that you ask if I got home safe. Now I hear your voice
 *     every time I forget to text."
 *
 *  Everything below is original SAMPLE text, ready to be replaced
 *  with the real notes from her eight friends.
 * ============================================================
 */

export type PaperVariant = "cream" | "blush" | "sage" | "sky" | "sand";
export type StampVariant = "sun" | "shell" | "wave" | "bloom" | "star";

export interface BirthdayLetter {
  /** Unique slug, no spaces. Referenced by saved progress — keep stable. */
  id: string;
  /** The friend's full name. */
  friendName: string;
  /** How she signs her name inside the letter. */
  signature: string;
  /**
   * Name shown on the envelope front, if different from `signature`
   * (e.g. envelope from "Joshna", letter signed "El"). Defaults to signature.
   */
  envelopeName?: string;
  /** Opening line of the letter, exactly as it should appear. */
  greeting: string;
  signOff?: string;
  /** Her full personal note. One string per paragraph, shown verbatim. */
  paragraphs: string[];
  /**
   * Optional bullet-point lines of her note, shown verbatim as bullets
   * (unnumbered). Use this when she sends her letter in bullet format.
   */
  bullets?: string[];
  /**
   * Her complaint-into-compliment entries. Together, all letters must
   * contain exactly 10. Numbered automatically 1–10 in letter order.
   */
  things: string[];
  /** Envelope paper colour. Optional decoration only. */
  paper?: PaperVariant;
  /** Envelope stamp design. Optional decoration only. */
  stamp?: StampVariant;
}

export interface BirthdayContent {
  /** Her name — change this one line to personalise the whole app. */
  recipientName: string;
  /** Short handwritten invitation on the scrapbook cover. */
  heroInvitation: string;
  /** Short paragraph under the cover title. */
  heroIntro: string;
  /** The eight letters. Order here is the order of Previous / Next. */
  letters: BirthdayLetter[];
  /** The card unlocked once all eight distinct letters have been opened. */
  finalWish: {
    heading: string;
    paragraphs: string[];
    signOff: string;
  };
}

export const birthdayContent: BirthdayContent = {
  // ---------------------------------------------------------------
  // HER NAME — shown as "Sound" everywhere in the app.
  // ---------------------------------------------------------------
  recipientName: "Sound",

  heroInvitation: "We left something for you on the porch.",

  heroIntro:
    "Eight envelopes, left in the sun on the porch rail. Open them in any order — read every one, and something else opens too.",

  // ---------------------------------------------------------------
  // THE EIGHT LETTERS
  // Replace each friend's name, greeting, paragraphs and things
  // with the real note she sends you. Keep exactly eight letters
  // and exactly ten `things` entries in total.
  // ---------------------------------------------------------------
  letters: [
    {
      // Letter 1 — REAL letter from Joshna, exactly as sent.
      // Envelope is from Joshna; she signs inside as "El".
      id: "joshna",
      friendName: "Joshna",
      envelopeName: "Joshna",
      signature: "El",
      greeting: "Dear Max,",
      signOff: "With love,",
      paragraphs: [],
      bullets: [
        "I hate how one random meeting made me so attached to you.",
        "I hate how you make every trip a memory worth keeping.",
        "I hate how I can't plan a trip without thinking of you.",
        "I hate how you show up at my doorstep just because I said I was bored.",
        "I hate how you never let me feel sad.",
        "I hate how you've made all these years so memorable.",
        "I hate how you've made me believe in a friendship this beautiful.",
        "I hate how you somehow became my very own Max. ❤️",
      ],
      things: [],
      paper: "blush",
      stamp: "sun",
    },
    {
      // Letter 2 — REAL letter from Gokul, exactly as sent.
      id: "gokul",
      friendName: "Gokul",
      signature: "Gokul",
      greeting: "Dear Sound,",
      signOff: "With love,",
      paragraphs: [],
      bullets: [
        "I hate how a movie \"Retro\" gave me my best friend.",
        "I hate how you made me feel better when I was down.",
        "I hate how you turn each and every things into memories.",
        "I hate how the random bus rides were changed into golden memories.",
        "I hate how cute you look when you’re annoyed.",
        "I hate how one little pinch from you changed as my intro.",
        "I hate that forever still feels too short for a friendship like ours❤️",
      ],
      things: [],
      paper: "cream",
      stamp: "wave",
    },
    {
      // Letter 3 — REAL letter from Anu, exactly as sent.
      id: "anu",
      friendName: "Anu",
      signature: "Anu",
      greeting: "Dear Sound,",
      signOff: "With Love,",
      paragraphs: [],
      bullets: [
        "I hate how beautifully you express yourself.",
        "I hate how you turn your emotions into art.",
        "I hate how effortlessly you pour your heart and soul into your diary.",
        "I hate how effortlessly you became my friend in such a short time.",
        "I hate that I wish nothing but all the love you hope for and deserve to find its way to you.",
      ],
      things: [],
      paper: "sage",
      stamp: "bloom",
    },
    {
      // Letter 4 — REAL letter from Sathya, exactly as sent
      // (shown as bullets, per the agreed format).
      id: "sathya",
      friendName: "Sathya",
      signature: "Sathya",
      greeting: "Dear Sound,",
      signOff: "With Love,",
      paragraphs: [],
      bullets: [
        "I hate how one random meeting made you such an important part of my life.",
        "I hate how our everyday bus rides turned into unforgettable memories.",
        "I hate how you can't go a single day without playfully beating me.",
        "I hate how a friend's friend became my favourite headache.",
        "I hate how your childishness makes me dedicate Chella Magale to you.",
        "I hate how you gave me the cutest and weirdest nicknames, Chitta and Kutta.",
        "I hate how every trip with you gives me another memory to cherish.",
        "I hate how your bucket list keeps growing, and I'm still waiting to take you everywhere.",
        "I hate how we became so close that we almost forgot who introduced us.",
        "I hate how a random stranger became someone I never want to lose. ❤",
      ],
      things: [],
      paper: "sky",
      stamp: "star",
    },
    {
      // Letter 5 — REAL letter from Ruby, exactly as sent.
      id: "ruby",
      friendName: "Ruby",
      signature: "Ruby",
      greeting: "Dear Sound,",
      signOff: "With Love,",
      paragraphs: [],
      bullets: [
        "I hate you when you said you not eat chicken.",
        "I hate you when you order every food and en thalai la vachu katuna.",
        "I hate you when you preserve the butterfly which was given by me.",
        "I hate you when you go to eat food without me and send a foodphoto🤧😤",
        "I hate you when you ask which dress suits you.",
      ],
      things: [],
      paper: "sand",
      stamp: "shell",
    },
    {
      // Letter 6 — REAL letter from Varun, exactly as sent.
      id: "varun",
      friendName: "Varun",
      signature: "Varun",
      greeting: "Dear Sound,",
      signOff: "With Love,",
      paragraphs: [],
      bullets: [
        "I hate the adorable way you smile for your loved ones.",
        "I hate that you stay so strong even when you're emotionally drained.",
        "I hate how effortlessly you overflow with love.",
        "I hate when you playfully slap me for acting silly.",
        "I hate your effortless, natural beauty.",
        "And most of all, I hate how much I adore your cute, childlike mischief.",
      ],
      things: [],
      paper: "blush",
      stamp: "wave",
    },
    {
      // Letter 7 — REAL letter from Kirupa, exactly as sent.
      id: "kirupa",
      friendName: "Kirupa",
      signature: "Kirupa",
      greeting: "Dear Sound,",
      signOff: "With Love,",
      paragraphs: [],
      bullets: [
        "I hate how you went from being a stranger to becoming my favourite headache.",
        "I hate how we've had a million fights but still haven't managed to get rid of each other.",
        "I hate how you know exactly how to annoy me and still get away with it.",
        "I hate how college gave me so many memories, but most of them involve you.",
        "I hate how you're stuck with me from first year and there's no escaping now, my piggy! ❤️",
      ],
      things: [],
      paper: "cream",
      stamp: "sun",
    },
    {
      // Letter 8 — SAMPLE placeholder. Carries all 10 placeholder `things`
      // until the real 8th letter replaces it.
      id: "wren",
      friendName: "Wren Calloway",
      signature: "Wren",
      greeting: "Dear Sound —",
      paragraphs: [
        "Other people collect souvenirs. You collect whole summers and hand pieces of them back to everyone, wrapped in stories, until we realise we are carrying your light around in our pockets. I still have the ticket stub from that afternoon you swore would be 'fine, probably' and turned into the day we talk about most.",
        "I hope this year is generous with you. I hope it brings you long-lit evenings, water warm enough to swim in at dusk, and friends who know to bring the good chairs for you the way you always bring them for us.",
        "You turned our summers pretty long before this letter. Happy birthday.",
      ],
      things: [
        "I hate that you sing every song slightly wrong and completely on purpose. The car is a better, sillier place for it — I now sing the wrong words with confidence, which feels like a life skill you gifted me.",
        "I hate that you remember the exact date of every tiny adventure. My camera roll is complete chaos, but your memory keeps our whole friendship beautifully organised.",
        "I hate that you always text me the sunset before you watch it yourself. Like the sky is incomplete until I've seen it too — and somehow, annoyingly, you're always right.",
        "I hate that you always laugh before the punchline, so half the time I'm laughing at you laughing — and somehow that version is funnier.",
        "I hate that you make saying sorry feel unnecessary. You forgive me before I've even finished apologising, which is unfairly kind and slightly annoying.",
        "I hate that you turn completely ordinary days into the ones we remember. I have run out of normal Tuesdays since you arrived, and I would not trade a single one of them back.",
        "I hate that you make leaving feel like a promise instead of a goodbye. Every doorstep hug comes with your next plan already made, which is why distance never quite wins against you.",
        "I hate that you keep every ticket stub, dried flower and terrible doodle we ever made. Your drawer is basically our friendship's museum, and I never want it curated down.",
        "I hate that you always know the right words when I have none. You sit with the silence first, then somehow say the one sentence that makes everything bearable.",
        "I hate that you turn every goodbye into a mini-planned reunion. I leave already knowing when I'll see you next, and I secretly love never having to properly miss you.",
      ],
      paper: "sage",
      stamp: "star",
    },
  ],

  // ---------------------------------------------------------------
  // THE FINAL BIRTHDAY CARD — unlocked after all eight letters.
  // Replace `paragraphs` with everyone's joint birthday wish.
  // ---------------------------------------------------------------
  finalWish: {
    heading: "Happy Birthday",
    paragraphs: [
      "May you always have a reason to laugh till your stomach hurts and the courage to go after whatever makes you happy. On the days you need a little backup, you’ve got a whole crowd of friends ready to cheer you on, bring snacks, and offer wildly conflicting advice. We love you. Now claim the biggest slice before this crowd starts singing. 💛",
    ],
    signOff: "Signed with sand, salt and love — all eight of us",
  },
};
