/* ============================================================
   THE ONLY FILE YOU NEED TO EDIT.
   All the words on the site live here. Nothing is a placeholder
   any more — but it's all written in my voice, not yours, so
   change anything that doesn't sound like you or isn't true.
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
    "No.",
    "Still no.",
    "That's three. This is getting worrying.",
    "Are you even the right person?",
    "Fine. Hint: it's what you used to be called.",
  ],

  /* ---------- FAKE LOADING SCREEN ---------- */

  bootLines: [
    "Starting up...",
    "Looking for the birthday girl...",
    "Found her. She's asleep.",
    "Attempting to wake subject...",
    "Attempt failed.",
    "Trying again in 20 minutes...",
    "Loading compliments (20 found)",
    "Loading her flaws...",
    "Still loading her flaws...",
    "Giving up on that one.",
    "Ready.",
  ],

  /* ---------- HERO ---------- */

  // Little line under the giant name.
  heroSub: "is another year older and still asleep",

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
    body: "This is to certify that {name} has completed {age} years, most of them asleep, and is hereby cleared to continue.",
    // Signed by — keep it dumb.
    signer: "Signed, someone with no authority to sign this",
    seal: "NOT A REAL DOCUMENT",
  },

  /* ---------- FAKE STATS DASHBOARD ---------- */
  // value = the number it counts up to. suffix = what goes after.

  stats: [
    { value: 5,   suffix: "hrs", label: "On her phone the night before an exam" },
    { value: 11,  suffix: "hrs", label: "Slept, given half a chance" },
    { value: 100, suffix: "",    label: "Calls made to wake her up. Still slept." },
    { value: 0,   suffix: "",    label: "Times she's taken her own medical advice" },
    { value: 100, suffix: "%",   label: "Chance the coffee is cold" },
    { value: 1,   suffix: "",    label: "Of her. That's the entire supply." },
  ],

  /* ---------- THE ROAST LIST ---------- */
  // Affectionate jabs. Replace with real ones — the specific ones land hardest.

  reasons: [
    "A whole doctor who will not go to a doctor. You'll put it off for weeks and call it fine.",
    "\"What what time what what happens ohh happen eyy happenuuu......\" — you, constantly. Not nothing. Destiny.",
    "You sleep through everything and then blame the phone for being on silent.",
    "Anything involving numbers goes straight to me. You don't even pretend anymore.",
    "You said you don't like gifts, which is a very convenient thing to say in August.",
    "You'll stay up till 3am on your phone the night before an exam and still do fine, which is honestly the most annoying part.",
    "The headaches. Here's to a year with far fewer of them, and to you actually getting them looked at.",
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
      q: "\"What what time what what happens ohh happen eyy happenuuu......\" — what does it mean?",
      options: ["Nothing at all", "Even you don't know", "Destiny"],
      correct: 2,
      roastRight: "Correct. It was never nothing.",
      roastWrong: "Wrong. It's destiny. Obviously.",
    },
    {
      q: "How do you actually wake up in the morning?",
      options: ["An alarm, like a normal person", "Sunlight and good habits", "He calls me. Repeatedly."],
      correct: 2,
      roastRight: "Correct. No alarms. Just me, calling, until it works.",
      roastWrong: "It's me. It has always been me. About a hundred times.",
    },
  ],

  // Results by score. Keys are how many she got right.
  quizResults: {
    0: "Zero out of four. You slept through a quiz about yourself. On brand.",
    1: "One. And I'd bet everything it wasn't the maths one.",
    2: "Half. About the same hit rate as me calling you in the morning.",
    3: "Three out of four. Suspiciously good. Did you use the calculator?",
    4: "Perfect score. You know exactly who you are and you've chosen this. Respect.",
  },

  /* ---------- DAILY COUPLES QUIZ ---------- */
  // You both answer the same few questions each day. Once you've both
  // answered, it shows your answers side by side and counts the matches.
  // Questions change at midnight on `timezone` above. One go each per day.
  // Send her the link with #daily on the end to skip the intro.
  //
  // Write {her} and {him} anywhere in a question or option and they become
  // the names below — so the same question reads right on both phones.
  // Avoid "me"/"you" in options: you'd each mean a different person.
  //
  // Optional per question:  same: "...", different: "..."  (or one `reply`
  // for both) — shown after the reveal.
  //
  // Add as many questions as you like. Once the bank runs out it loops.
  // TODO: the best ones are things only the two of you know. Add those.

  dailyQuiz: {
    perDay: 3,
    // Day 1. Don't change this once you've started, or the days reshuffle.
    startDate: "2026-12-13",

    // How each of you shows up on screen.
    players: { her: "Yashu", him: "Ullas" },

    // Where answers are stored so you can see each other's. Until url and key
    // are filled in, answers only save on the phone they were made on.
    // Setup steps: README → "The daily couples quiz". The key is the public
    // "publishable" (or "anon") key — never paste the secret/service_role key here.
    database: {
      url: "https://heshaoxgmjafivhgpnsa.supabase.co",
      key: "sb_publishable_Uv0D1xGWIG8GOvgq7S5Hzw_4YWbCZZC",
      // Shared code that ties your answers together. Any random string works;
      // just don't change it later or your history disappears.
      room: "502c72f8f321351f53afff72",
    },

    questions: [
      {
        q: "Who said \"I love you\" first?",
        options: ["{her}", "{him}", "We're still arguing about this"],
        same: "Settled, then. Finally.",
        different: "We'll be discussing this.",
      },
      {
        q: "How does {her} actually wake up in the morning?",
        options: ["An alarm, like a normal person", "{him} calls. Repeatedly.", "She doesn't. Not really."],
        same: "A hundred calls, minimum.",
      },
      {
        q: "Who's in charge of anything involving numbers?",
        options: ["{her}", "{him}", "The calculator, and it's losing"],
      },
      {
        q: "{her}'s order, every single time?",
        options: ["Hot coffee", "Cold coffee", "Tea, like a sensible person"],
      },
      {
        q: "Who falls asleep mid-conversation?",
        options: ["{her}", "{him}", "Equal"],
        same: "Four minutes. It's been timed.",
      },
      {
        q: "What is {him} to {her}, officially?",
        options: ["Her lucky charm", "Her free-consultation patient", "Both, depending on the week"],
      },
      {
        q: "Who's the calm one when something actually goes wrong?",
        options: ["{her}", "{him}", "Neither. We panic as a team."],
      },
      {
        q: "Who says \"I'm fine\" when they're not?",
        options: ["{her}", "{him}", "Both of us, constantly"],
        reply: "Either way, let's both stop.",
      },
      {
        q: "Perfect day together?",
        options: ["Long drive, no plan", "Food, then a nap", "Home, phones off, talking for hours"],
      },
      {
        q: "Who's going to get their headaches checked this month?",
        options: ["{her}, she promises", "Next month", "What headaches"],
        reply: "Book it. It's being asked about.",
      },
      {
        q: "Who's more stubborn?",
        options: ["{her}", "{him}", "Not answering that"],
      },
      {
        q: "First thing you do when {him} is back?",
        options: ["Eat", "Go somewhere", "Not let go for a while"],
        reply: "Soon.",
      },
      {
        q: "Who'd survive longer on a desert island?",
        options: ["{her}", "{him}", "Neither. Day two, tops."],
      },
      {
        q: "Who replies faster?",
        options: ["{her}", "{him}", "Depends who's asleep"],
      },
      {
        q: "Who's the better cook?",
        options: ["{her}", "{him}", "Swiggy"],
      },
    ],

    // Verdicts by how many answers matched (out of perDay).
    results: {
      0: "Zero matches. Are you two even talking?",
      1: "One. We'll work on it. Tomorrow, specifically.",
      2: "Two. Same wavelength, mostly.",
      3: "Clean sweep. One brain, two phones.",
    },
  },

  /* ---------- THE UNCLICKABLE BUTTON ---------- */

  runaway: {
    question: "Be honest. Are you the best person alive?",
    yes: "Obviously",
    no: "No",
    // Shown after she gives up chasing the No button.
    surrender: "The 'No' button has been permanently disabled. Management's decision. Final.",
  },

  /* ---------- COMPLIMENT MACHINE ---------- */
  // Whole lines, not word-salad. She sees every one before any repeats.
  // Cut anything that isn't true and write it the way you'd actually say it.

  compliments: [
    "You fall asleep in about four minutes. I've never seen anything like it.",
    "You remember small things people tell you and bring them up weeks later.",
    "You're better at your job than you will ever admit out loud.",
    "Your handwriting is genuinely terrible and I'd know it anywhere.",
    "You are funny on purpose about half the time and by accident the rest.",
    "You're the calm one when something actually goes wrong.",
    "You take care of everyone before yourself. Every time. It's a problem.",
    "Nobody says it like you do. Nobody has even tried.",
    "You worked very hard for that degree and you talk about it like it just happened to you.",
    "You laugh at stupid things and it is the best sound in the room.",
    "You're kind to people who can't do anything for you.",
    "You get up on four hours of sleep and still answer my messages.",
    "You're stubborn in the exact way that gets things done.",
    "You make being around you extremely easy.",
    "You have never once made me feel like I was too much.",
    "You'd drop everything for someone who needed you. You've done it.",
    "You order the same cold coffee every time and you're right to.",
    "You notice when someone's off before they've said anything.",
    "You say you don't want anything and then you're happy for days.",
    "You're the best part of a normal day.",
  ],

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
    { src: "img/1.jpeg", caption: "This one's my favourite." },
    { src: "img/2.jpeg", caption: "You always look like you're about to laugh." },
    { src: "img/3.jpeg", caption: "You sent me about forty of these to pick from." },
    { src: "img/4.jpeg", caption: "The roses. And you said you didn't want anything." },
    { src: "img/5.jpeg", caption: "You said you didn't like this one. You're wrong." },
    { src: "img/6.jpeg", caption: "The plant wall. You were very pleased with yourself." },
  ],

  /* ---------- THE ACTUAL SINCERE PART ---------- */
  // The one section with no jokes. Each string is a paragraph.

  // His words, pasted exactly as written. Kannada + emoji intentional —
  // don't let an editor "fix" the spelling or the apostrophes.

  letterTag: "from me",

  letter: [
    "ನಗುತ ನಗುತ ಬಾಳು ನೀನು ನೂರು ವರುಷಾ…..🫶🏻",
    "Happiest birthday yashuuuuuuu 🎉",
    "24 hagoyth nam madam(aunty) ge😂 - jokingg yaa",
    "Nag nagtha iru, life alli nin yella achieve madu 👍 and madthiya and i’m damn sure about that 😤",
    "And a huge thanks for bearing me and being a constant support 🫡 and how can I forget  MY LUCKY CHARM nivuuu ✨",
    "And I never doubt about ur lucky charm effects on me… recent hagey nene nodidiya 🤗",
    "And 👩‍⚕️ hagbitrii masth bidri free consultation nange 😅",
    "Nxt idake settle hagdhe next level ge prepare hagbek, U have big dreams to achieve 🏆 Nin amma appa tej ajji n me we’ll support you go for it pakka nin madthiya, I celebrate n feel your success as mine dude 😁",
    "And gift bagge jasthi tale kedsobeda chillaxx and ENJOYYYY",
    "And take care of yourself maamuu, be healthy n fit nxt nam mam full fitness mode alli irthare",
    "Nan bandilla antha ahh bejar madkobardhu",
    "Barthini bandh nin joothe irthini - just give me some time maamuu",
    "Once again Happy birthday to my lady 💃🏻",
    "It’s your day and you’ve a great year ahead and baby GOA ge hogtha idhe masth enjoyy madd",
    "It will be ur one of the best bday",
  ],

  letterSignoff: "I love YU so much ❤️",

  /* ---------- FOOTER ---------- */

  footer: "No template. Just me and too much free time.",
};
