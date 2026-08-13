/* ============================================================
   THE ONLY FILE YOU NEED TO EDIT.
   Everything marked TODO is a placeholder — swap in real stuff.
   ============================================================ */

const CONFIG = {

  /* ---------- THE BASICS ---------- */

  // Her name, as it should appear big and loud on screen.
  name: "YASHASWINI",

  // Birthday in YYYY-MM-DD. Year matters — age is calculated from it.
  // Reads 23 until 14 Aug, then flips to 24 on the day by itself.
  birthDate: "2002-08-14",

  // Whose clock decides when the age flips. She's in India, so the site turns
  // her 24 at midnight IST — not at midnight wherever the viewer happens to be.
  // Any IANA zone name works ("America/New_York", "Europe/London", ...).
  timezone: "Asia/Kolkata",

  /* ---------- THE DOOR ---------- */

  // Passphrase to get in. Case and spaces are ignored.
  // Pick something only she'd guess. Set to null to remove the gate entirely.
  passphrase: "roopa",

  // The riddle/hint shown above the password box.
  gateRiddle: "Before you were Yashaswini, what were you?",

  // Shown when she gets it wrong. Gets funnier the more she fails.
  gateWrong: [
    "Nope. Try again.",
    "Still no. Confidence was nice though.",
    "That's three. I'm starting to worry.",
    "Are you even the right person",
    "Fine. Hint: it's the obvious one.",
  ],

  /* ---------- FAKE LOADING SCREEN ---------- */

  bootLines: [
    "Initializing birthday protocol...",
    "Locating the birthday girl...",
    "Target acquired. She's on her phone.",
    "Calculating how great she is...",
    "ERROR: number too large",
    "Retrying with bigger number...",
    "Loading compliments (4,271 found)",
    "Loading her flaws (0 found)",
    "Rechecking flaws... (ok, 1 found, hidden)",
    "Warming up confetti cannons",
    "Ready.",
  ],

  /* ---------- HERO ---------- */

  // Little line under the giant name.
  heroSub: "is somehow another year older and still winning",

  /* ---------- THE POSTER ---------- */
  // The layered-typography piece: giant word behind, her photo cut out in
  // front, name and title tucked around her.
  //
  // IMPORTANT: `photo` must be a PNG with the background REMOVED (transparent),
  // otherwise she'll sit in a rectangle and the layering effect is lost.
  // On macOS: right-click the image in Finder > Quick Actions > Remove Background.
  // Or use remove.bg / Canva / Photoshop. Export as .png, not .jpg.

  poster: {
    photo: "img/poster.png",

    // Small letter-spaced word above.
    kicker: "HAPPY",

    // The giant word behind her, one array item per line.
    bigLines: ["BIRTH", "DAY"],

    // Leave null to reuse `name` from up top.
    posterName: null,

    // Bottom-right title block.
    roleSmall: "Diagnoses you unprompted",
    roleBig: "Doctor",

    // Her catchphrase. Leave quoteLines empty to let it stand on its own.
    quoteTitle: "What what time what what happens ohh happen eyy happenuuu......",
    quoteLines: [],

    // Small footer line inside the poster.
    url: "est. 14 August 2002",

    // "light" matches the reference. "dark" blends into the rest of the site.
    theme: "light",
  },

  /* ---------- CERTIFICATE ---------- */

  certificate: {
    title: "CERTIFICATE OF EXCELLENCE",
    // {name} and {age} get replaced automatically.
    body: "This certifies that {name} has successfully completed {age} full laps around the sun with elite form, minimal damage, and an unreasonable amount of charisma.",
    // Signed by — keep it dumb.
    signer: "The International Board of Her Being Great",
    seal: "100% CERTIFIED",
  },

  /* ---------- FAKE STATS DASHBOARD ---------- */
  // value = the number it counts up to. suffix = what goes after.

  stats: [
    { value: 100, suffix: "%",   label: "Objectively correct in arguments" },
    { value: 0,   suffix: "",    label: "Bad outfits, all time" },
    { value: 47,  suffix: "min", label: "Average time spent saying 'ok I'm leaving now'" },
    { value: 9,   suffix: "/10", label: "Photos she deletes of herself that were fine" },
    { value: 1,   suffix: "",    label: "Of her, globally. Verified." },
    { value: 0,   suffix: "",    label: "Times she has taken her own medical advice" },
  ],

  /* ---------- THE ROAST LIST ---------- */
  // Affectionate jabs. Replace with real ones — the specific ones land hardest.

  reasons: [
    "You laugh at your own jokes before you finish them. Every time.",
    "You say 'I'm not hungry' and then eat 60% of my food.",
    "You have 4,000 unread notifications and zero anxiety about it.",
    "A whole doctor who will not go to a doctor. You'll put it off for weeks and call it fine.",
    "\"What what time what what happens ohh happen eyy happenuuu......\" — you, constantly, meaning nothing.",
    "The headaches. Here's to a year with far fewer of them, and to you actually getting them looked at.",
    "TODO: her weirdest opinion, stated as fact",
    "TODO: something she's dramatically bad at",
    "You're annoying about it. You're also right about it. Usually both.",
  ],

  /* ---------- QUIZ: HOW WELL DOES SHE KNOW HERSELF ---------- */
  // correct = index of the right answer (0-based).

  // `roastRight` / `roastWrong` let a question answer back differently.
  // A plain `roast` still works if you want one line for both.

  quiz: [
    {
      q: "No phone. No fingers. What is 7 × 8?",
      options: ["54", "56", "I refuse to participate in this"],
      correct: 1,
      roastRight: "56. Correct. It took you a while and your lips moved, but correct.",
      roastWrong: "It's 56. You prescribe actual medication. We've all agreed not to think about this.",
    },
    {
      q: "You said you'd nap for 20 minutes. Realistically?",
      options: ["20 minutes", "About an hour", "Four hours and a whole new personality"],
      correct: 2,
      roastRight: "Correct. The 20-minute nap has never once been 20 minutes.",
      roastWrong: "Four hours. You wake up confused about what day it is. Every time.",
    },
    {
      q: "Someone hands you a hot coffee. What does your face do?",
      options: ["Nothing, I'm normal about it", "Politely waits for it to cool", "Visible betrayal"],
      correct: 2,
      roastRight: "Correct. Hot coffee is a personal insult and cold coffee is a personality.",
      roastWrong: "Your face does the thing. It has always done the thing.",
    },
    {
      q: "How many alarms are on your phone right now?",
      options: ["One, like an adult", "Three or four", "Nine, and I sleep through all of them"],
      correct: 2,
      roastRight: "Nine alarms. Zero effect. Genuinely one of medicine's great unsolved problems.",
      roastWrong: "It's nine. I have seen the screen. You sleep through all nine.",
    },
  ],

  // Results by score. Keys are how many she got right.
  quizResults: {
    0: "Zero out of four. You slept through a quiz about yourself. On brand.",
    1: "One. And I'd bet everything it wasn't the maths one.",
    2: "Half. Roughly the success rate of your alarms.",
    3: "Three out of four. Suspiciously good. Did you use the calculator?",
    4: "Perfect score. You know exactly who you are and you've chosen this. Respect.",
  },

  /* ---------- THE UNCLICKABLE BUTTON ---------- */

  runaway: {
    question: "Be honest. Are you the best person alive?",
    yes: "Obviously",
    no: "No",
    // Shown after she gives up chasing the No button.
    surrender: "The 'No' button has been permanently disabled. Management's decision. Final.",
  },

  /* ---------- INFINITE COMPLIMENT GENERATOR ---------- */
  // Randomly combines: opener + adjective + noun. Add as many as you want.

  compliments: {
    openers: [
      "Scientifically speaking, you are a",
      "Independent studies confirm you are a",
      "The government has classified you as a",
      "Against all odds, you remain a",
      "Nine out of ten experts agree: you are a",
      "It has been peer-reviewed. You are a",
    ],
    adjectives: [
      "devastating", "unreasonably competent", "criminally charming",
      "structurally sound", "aggressively lovable", "top-shelf",
      "federally protected", "limited-edition", "concerningly attractive",
      "TODO_ADJECTIVE",
    ],
    nouns: [
      "human being", "menace", "national treasure", "problem (good kind)",
      "situation", "phenomenon", "unit of pure serotonin",
      "argument for the existence of good things", "TODO_NOUN",
    ],
  },

  /* ---------- SCRATCH CARD ---------- */

  scratch: {
    prompt: "You said you don't like gifts. Scratch anyway.",
    // What's underneath.
    prize: "It's me. I'm the gift.",
    subPrize: "Non-refundable. No exchanges. Conveniently already in your life.",
  },

  /* ---------- PHOTO GALLERY ---------- */
  // Drop images into the img/ folder and put the filenames here.
  // Captions are the whole joke — make them mean.

  gallery: [
    { src: "img/1.jpg", caption: "TODO: a caption that will make her say 'DELETE THAT'" },
    { src: "img/2.jpg", caption: "TODO caption" },
    { src: "img/3.jpg", caption: "TODO caption" },
    { src: "img/4.jpg", caption: "TODO caption" },
    { src: "img/5.jpg", caption: "TODO caption" },
    { src: "img/6.jpg", caption: "TODO caption" },
  ],

  /* ---------- THE ACTUAL SINCERE PART ---------- */
  // The one section with no jokes. Each string is a paragraph.

  letter: [
    "TODO: Here's where you stop being funny for thirty seconds.",
    "TODO: Say the thing you'd never say out loud. Say what she's like to be around. Say what she's better at than she thinks she is.",
    "TODO: Keep it short. Short hits harder.",
  ],

  letterSignoff: "Happy birthday.", // TODO: sign it however you want

  /* ---------- FOOTER ---------- */

  footer: "Built by hand. No template. Suspicious amount of effort.",
};
