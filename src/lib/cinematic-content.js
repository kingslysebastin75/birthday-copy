// ─────────────────────────────────────────────────────────────────────────────
//  🎬 CINEMATIC BIRTHDAY STORY FOR METHINI RAI 
//  Premium, emotional, elegant birthday website with 11-section narrative flow
//  Edit this file to personalize the content for Methini Rai
// ─────────────────────────────────────────────────────────────────────────────

export const HER_NAME = 'METHINI RAI'

/* 01 — OPENING SCREEN ------------------------------------------------------- */
export const OPENING = {
  glowingParticle: true,
  lines: [
    'Hey, Methini Rai....',
    '',
    'I made something for you.',
    '',
    'Not just a birthday wish.',
    '',
    'A little something about us.',
  ],
  buttonLabel: 'ENTER ✦',
  note: 'music begins after entering',
}

/* 02 — BIRTHDAY REVEAL ----------------------------------------------------- */
export const BIRTHDAY_REVEAL = {
  lines: [
    'Today is a little different.',
    '',
    'Because today…',
    '',
    'Someone very special was born.',
  ],
  nameReveal: 'METHINI RAI',
  birthdayMessage: 'HAPPY BIRTHDAY 🎂',
  confetti: true,
  particles: true,
  lightEffects: true,
}

/* 03 — HOW IT STARTED ------------------------------------------------------ */
export const HOW_IT_STARTED = {
  title: 'It Started With A Video Call…',
  paragraphs: [
    'It wasn’t some dramatic moment.',
    'It wasn’t planned.',
    'It was simply a video call with a friend.',
    '',
    'And somewhere in that ordinary moment…',
    '',
    'I met you.',
    '',
    'Funny how some of the best things in life start so casually.',
  ],
  visualElements: [
    'Video Call',
    'Conversation', 
    'Connection',
    'Friendship'
  ]
}

/* 04 — FOUR MONTHS --------------------------------------------------------- */
export const FOUR_MONTHS = {
  title: '4 Months.',
  timeline: [
    {
      month: 'Month 01',
      title: 'A simple introduction.',
    },
    {
      month: 'Month 02', 
      title: 'Getting to know each other.',
    },
    {
      month: 'Month 03',
      title: 'More conversations. More laughs.',
    },
    {
      month: 'Month 04',
      title: 'A friendship that became genuinely special.',
    },
  ],
  reflection: [
    'Four months may not sound like a long time…',
    '',
    'But sometimes, time isn’t what makes a friendship special.',
    '',
    'It’s the moments inside it.',
  ]
}

/* 05 — THE LITTLE THING ---------------------------------------------------- */
export const LITTLE_THING = {
  intro: [
    'There are a lot of little things about you…',
    '',
    'But there’s one thing I always notice.',
  ],
  reveal: 'YOUR VOICE.',
  description: [
    'There’s something about hearing your voice…',
    'It can turn an ordinary conversation into something I remember.',
  ]
}

/* 06 — OUR RANDOM MOMENTS -------------------------------------------------- */
export const RANDOM_MOMENTS = {
  title: 'And Then There Are The Random Moments… 😂',
  cards: [
    {
      title: 'Random conversations',
      description: 'The ones that start with "hey" and end three hours later.',
    },
    {
      title: 'Stupid jokes',
      description: 'The kind that only make sense to us.',
    },
    {
      title: 'Inside jokes',
      description: 'One word, one look, and we both know.',
    },
    {
      title: 'Laughing at things nobody else understands',
      description: 'Our own private comedy show.',
    },
    {
      title: 'Completely unnecessary conversations',
      description: 'The best kind of conversations.',
    },
    {
      title: 'Unexpected funny moments',
      description: 'When life gives us material without asking.',
    },
  ],
  insideJokeCard: {
    title: 'That One Joke…',
    content: '[MY INSIDE JOKE GOES HERE]',
    note: '// Edit this line with your actual inside joke',
  }
}

/* 07 — FOUR MONTHS OF LITTLE THINGS --------------------------------------- */
export const MEMORY_WORDS = {
  floatingWords: [
    'Conversations',
    'Laughs',
    'Jokes',
    'Random Moments',
    'Late Talks',
    'Inside Jokes',
    'Small Memories',
    'Friendship',
  ],
  conclusion: [
    'And somehow…',
    '',
    'All of this happened in just four months.',
  ]
}

/* 08 — ONE SMALL SURPRISE ------------------------------------------------- */
export const GIFT_REVEAL = {
  intro: 'I have one more thing for you.',
  buttonLabel: 'OPEN 🎁',
  reveal: [
    'I\'m really glad that video call happened.',
    '',
    'Because it brought me a friend I didn\'t know I needed. ❤️',
  ],
  effects: {
    lightEmerge: true,
    particlesBurst: true,
    confetti: true,
    backgroundChange: true,
  }
}

/* 09 — BIRTHDAY MESSAGE --------------------------------------------------- */
export const BIRTHDAY_MESSAGE = {
  lines: [
    'Methini Rai…',
    '',
    'I hope this birthday brings you happiness.',
    '',
    'I hope you get everything you\'re working towards.',
    '',
    'I hope you have more reasons to smile.',
    '',
    'And I hope the next few months bring even more moments worth remembering.',
    '',
    'Thank you for becoming a special part of these four months.',
  ]
}

/* 10 — FINAL CINEMATIC REVEAL --------------------------------------------- */
export const FINAL_REVEAL = {
  buildUp: [
    'And now…',
    '',
    'The only thing left to say.',
  ],
  mainMessage: 'HAPPY BIRTHDAY',
  nameReveal: 'METHINI RAI❤️',
  effects: {
    confetti: true,
    floatingParticles: true,
    stars: true,
    lightRays: true,
    gentleGlow: true,
  }
}

/* 11 — FINAL FRIENDSHIP MESSAGE ------------------------------------------- */
export const FINAL_FRIENDSHIP = {
  lines: [
    'Four months ago…',
    'We were just connected through a video call.',
    '',
    'Today…',
    'You\'re someone I\'m genuinely happy to call my friend.',
    '',
    'Here\'s to more conversations.',
    'More jokes.',
    'More random moments.',
    'And more memories.',
    '',
    'Happy Birthday, Methini Rai. ❤️',
  ],
  closing: [
    'This website ends here…',
    '',
    'But the story doesn\'t.',
  ]
}

/* 🎵 MUSIC CONFIGURATION ------------------------------------------------- */
export const MUSIC = {
  tracks: [
    {
      title: 'Cinematic Birthday Theme',
      artist: 'ForMethini Rai',
      file: '/audio/track-1.wav',
      color: '#a78bfa',
    },
  ],
  autoPlay: false, // Music only starts after clicking ENTER
  controls: {
    playPause: true,
    mute: true,
    progress: true,
    animatedWave: true,
  }
}

/* 🎨 VISUAL STYLE CONFIGURATION ------------------------------------------- */
export const COLORS = {
  deepBlack: '#050208',
  midnightPurple: '#1e0a28',
  violet: '#7c3aed',
  softPink: '#f9a8d4',
  subtleGold: '#e9c46a',
  white: '#ffffff',
  
  gradients: {
    primary: 'linear-gradient(135deg, #7c3aed 0%, #f9a8d4 50%, #e9c46a 100%)',
    darkBackground: 'radial-gradient(100% 60% at 50% 10%, #100a22 0%, #07030d 55%, #050208 100%)',
    glassmorphism: 'linear-gradient(160deg, rgba(255,255,255,0.09), rgba(255,255,255,0.025))',
  }
}

/* 📱 RESPONSIVE BREAKPOINTS ----------------------------------------------- */
export const BREAKPOINTS = {
  mobile: '640px',
  tablet: '768px',
  laptop: '1024px',
  desktop: '1280px',
}

/* 🎬 ANIMATION CONFIGURATION ---------------------------------------------- */
export const ANIMATIONS = {
  durations: {
    cinematicTransition: 1.2,
    textReveal: 0.8,
    particleAppear: 2.5,
    giftOpen: 1.8,
  },
  easings: {
    cinematic: 'cubic-bezier(0.4, 0, 0.2, 1)',
    smooth: 'cubic-bezier(0.6, 0, 0.4, 1)',
    gentle: 'cubic-bezier(0.4, 0, 0, 1)',
  }
}