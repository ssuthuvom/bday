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
 *  2. `letters` — exactly NINE entries, one per friend / envelope.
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
 *  3. `finalWish` — the birthday card unlocked after all nine letters.
 *
 *  THE TEN THINGS
 *  --------------
 *  Across the nine letters there must be exactly TEN entries in the
 *  `things` arrays in total (one friend below has two, the rest one).
 *  They are numbered 1–10 automatically, in letter order, on the page —
 *  you never type the numbers yourself. Each entry is one short,
 *  playful complaint that turns into a sincere reason she is loved,
 *  for example:
 *    "I hate that you ask if I got home safe. Now I hear your voice
 *     every time I forget to text."
 *
 *  Everything below is original SAMPLE text, ready to be replaced
 *  with the real notes from her nine friends.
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
  /** The nine letters. Order here is the order of Previous / Next. */
  letters: BirthdayLetter[];
  /** The card unlocked once all nine distinct letters have been opened. */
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
    "Nine envelopes, left in the sun on the porch rail. Open them in any order — read every one, and something else opens too.",

  // ---------------------------------------------------------------
  // THE NINE LETTERS
  // Replace each friend's name, greeting, paragraphs and things
  // with the real note she sends you. Keep exactly nine letters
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
        "I hate that forever still feels too short for a friendship like ours❤️.",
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
      id: "claire",
      friendName: "Claire Whitmore",
      signature: "Claire",
      greeting: "My dearest Sound,",
      paragraphs: [
        "There is a version of every friendship where people drift, and then there is us — and you, holding the thread. You are the one who notices a quiet week and turns it into a porch, a playlist and two chairs angled toward the sea. I don't know how you do it, but I know every summer since you've been in it has felt like mine again.",
        "This year, let us do the noticing for you. Let us be the ones who arrive with coffee, who stay for the sunset, who say your name like it makes the day better. It does.",
        "All my love, always — I mean it more every year.",
      ],
      things: [
        "I hate that you make a playlist for every single drive, even the ten-minute one. Now ten quiet minutes in a car feel oddly unfinished unless your songs are arguing happily with the radio.",
        "I hate that you always save me the seat by the window. You know I go carsick in the middle, and somehow the best view always arrives with you already patting the chair beside you.",
      ],
      paper: "sand",
      stamp: "shell",
    },
    {
      id: "naomi",
      friendName: "Naomi Okafor",
      signature: "Naomi",
      greeting: "Sound,",
      paragraphs: [
        "Let's be honest: I have two complaints and I have saved them both for this envelope, because you deserve the deluxe edition. The first is that you remember everyone's order at every café within a two-mile radius, which means I have not made a decision for myself in years. The second is below. Both of them are really compliments wearing a disguise, and you already know it.",
        "You are the friend I call when something wonderful happens and also when something is merely fine and needs to become wonderful. You have an unfair gift for taking the second kind of day and quietly upgrading it.",
        "Happy birthday. I have ordered you the thing you always pretend you don't want. You're welcome.",
      ],
      things: [
        "I hate that you say “one more episode” like it's a scientifically measurable unit. It has never once been one more, and somehow those extra episodes are where our best conversations live.",
        "I hate that you wave at goodbyes like we'll never see each other again. Now every ordinary parting feels a little more precious, because you treat it like it matters — and you're right that it does.",
      ],
      paper: "blush",
      stamp: "wave",
    },
    {
      id: "tess",
      friendName: "Tess Mallory",
      signature: "Tess",
      greeting: "Hey you,",
      paragraphs: [
        "I wrote three drafts of this and threw them all away because everything true sounded too neat for you. So here is the messy version: you showed up in my life like good weather after a long grey stretch, and you have been insisting, ever since, that the sun is my natural state.",
        "Maybe it is. Maybe a person becomes sunny by standing next to you long enough. If so, I intend to stand there for decades, complaining happily the entire time.",
        "To the next summer, and the next. I'll bring the chairs if you bring the sky.",
      ],
      things: [
        "I hate that your bag contains a full emergency snack supply at all times. Half my favourite picnic-shaped accidents started with you producing a biscuit from nowhere like a magician with excellent priorities.",
        "I hate that you always know when I'm pretending to be fine. You arrive with snacks, sit on the floor, and somehow make even a quiet evening feel cared for.",
      ],
      paper: "cream",
      stamp: "sun",
    },
    {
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
      ],
      paper: "sage",
      stamp: "star",
    },
    {
      id: "bea",
      friendName: "Bea Fontaine",
      signature: "Bea",
      greeting: "Sound, my love,",
      paragraphs: [
        "Last one, so I'll say the big thing plainly: you are the summer I keep going back to. Not a season — a person. The version of every year when the light is gold, the porch is crowded, and somebody I love is laughing with sand still on her feet.",
        "Whatever this next year holds, hold your head up in it the way you hold up everyone else's. You are allowed to be the one who is celebrated, carried and sung to badly. We have been rehearsing all year.",
        "Happy birthday. Everything good is already on its way to you — we checked the tide tables.",
      ],
      things: [
        "I hate that you turn completely ordinary days into the ones we remember. I have run out of normal Tuesdays since you arrived, and I would not trade a single one of them back.",
        "I hate that you make leaving feel like a promise instead of a goodbye. Every doorstep hug comes with your next plan already made, which is why distance never quite wins against you.",
      ],
      paper: "sky",
      stamp: "bloom",
    },
  ],

  // ---------------------------------------------------------------
  // THE FINAL BIRTHDAY CARD — unlocked after all nine letters.
  // Replace `paragraphs` with everyone's joint birthday wish.
  // ---------------------------------------------------------------
  finalWish: {
    heading: "Happy Birthday",
    paragraphs: [
      "Nine envelopes, ten complaints, and not one of them true for longer than a sentence. That is the whole point we kept trying to make all summer: the things we tease you about are the very things we would miss most loudly if they ever went quiet.",
      "So here is our wish, signed by all nine of us: may this year love you the way you love a good beach day — completely, without checking the forecast, and with sand in places sand has no right to be. May you be surrounded, celebrated, sung to (slightly wrong), and reminded on the dullest Tuesday that we are all still on your porch.",
      "You turned this summer pretty. Now let us turn yours the same way, all year long.",
    ],
    signOff: "Signed with sand, salt and love — all nine of us",
  },
};
