/* ============================================================
   CPB ADVENT CALENDAR 2026 — 14-Day Config (weekdays only)
   Weekday dates: Dec 1–5, 8–12, 15–18 (skips Dec 6,7,13,14)
   14-word thank-you:
   "Thank you to every brilliant person on this CPB team
    for an unforgettable year!"
   ============================================================ */

const ADVENT_DATA = [
  {
    day: 1,
    emoji: '📈',
    teaser: 'Behind this door: a WLS strategist who makes data visualization look like an art form.',
    spotlight: {
      title: 'Jonathan Hu',
      subtitle: 'Sr. Strategy Manager, WLS Planning',
      body: 'Jonathan is one of those rare planners who makes a dense dashboard actually enjoyable to look at. At the July 2026 AMA he presented his dashboard work and genuinely got the room leaning forward — which is not a small feat for a planning meeting. Part of Malcolm\'s WLS team. Consistently solid, quietly impressive. 🧠'
    },
    trivia: {
      question: 'At which 2026 CPB meeting did Jonathan Hu present his dashboard work?',
      options: ['April Innovation Meeting', 'June Growth Meeting', 'July AMA Meeting', 'November Toronto Meeting'],
      answer: 2,
      explanation: 'Jonathan presented at the <strong>July 2026 AMA Meeting</strong> — and by all accounts, the dashboards were excellent.'
    },
    word: 'Thank'
  },
  {
    day: 2,
    emoji: '🎰',
    teaser: 'Behind this door: a Price is Right winner, Jungle walk-up music, and genuinely good vibes.',
    spotlight: {
      title: 'Jonathan Lum',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: 'Yes, Jonathan actually won the Showcase Showdown on The Price is Right. No, we will never stop bringing it up. His walk-up song is "Back on 74" by Jungle, he\'s a Montreal local, he loves Korean short ribs, and he joined the IoT team in 2024. The energy he brings to that team is real and it shows. 🎙️'
    },
    trivia: {
      question: 'What did Jonathan Lum win on The Price is Right?',
      options: ['Plinko jackpot', 'A new car', 'The Showcase Showdown', 'The Big Wheel spin'],
      answer: 2,
      explanation: 'Jonathan won the <strong>Showcase Showdown</strong> — the actual TV show, not a simulation. Lifetime bragging rights, fully earned.'
    },
    word: 'you'
  },
  {
    day: 3,
    emoji: '⭐',
    teaser: 'Behind this door: a cross-functional strategist and the proud owner of one very good dog.',
    spotlight: {
      title: 'Kyle Sakaguchi',
      subtitle: 'Sr. Strategy Manager, CPB S&P',
      body: 'Kyle does a lot of the work that doesn\'t fit cleanly into any one team\'s lane — complex, cross-functional stuff that requires knowing how the whole machine works. If a tricky initiative got done this year, Kyle was probably involved somewhere. Also: his dog is named Karl. Karl is excellent. Karl would like you to know this. 🐾'
    },
    trivia: {
      question: 'What is the name of Kyle Sakaguchi\'s dog?',
      options: ['Remy', 'Coco', 'Karl', 'Ruff'],
      answer: 2,
      explanation: '<strong>Karl</strong> is Kyle\'s dog — and an honorary member of the CPB pet roster.'
    },
    word: 'to'
  },
  {
    day: 4,
    emoji: '🌟',
    teaser: 'Behind this door: a WLN standout — and the owner of two of the team\'s most beloved pets.',
    spotlight: {
      title: 'Kaitlyne MacPherson',
      subtitle: 'Sr. Strategy Manager, WLN Planning',
      body: 'Kaitlyne is on Tyler\'s WLN Planning team and had a genuinely standout year in 2026 — the kind of year where her work quietly showed up in some of the team\'s strongest outputs. She\'s also the proud owner of <strong>Adora &amp; Vida</strong>. If you haven\'t seen their photos, that is a gap worth fixing immediately. 🐾'
    },
    trivia: {
      question: 'What are the names of Kaitlyne MacPherson\'s two pets?',
      options: ['Remy & Karl', 'Adora & Vida', 'Coco & Ruff', 'Vida & Coco'],
      answer: 1,
      explanation: '<strong>Adora &amp; Vida</strong> — two beloved members of the extended CPB family.'
    },
    word: 'every'
  },
  {
    day: 5,
    emoji: '💫',
    teaser: 'Behind this door: an IoT strategist at the heart of the connection growth story — and owner of Coco.',
    spotlight: {
      title: 'Arleen Kyle Fernandez',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: 'Arleen has been right in the middle of the GM &amp; KDDI connection growth story — the program that defined what this team could actually do. As part of Windy\'s IoT team, she\'s helped push numbers that would have seemed wild just two years ago. Also: her dog Coco is the second most famous CPB pet. Ruff remains #1. 🐾'
    },
    trivia: {
      question: 'What is the name of Arleen Kyle Fernandez\'s pet?',
      options: ['Ruff', 'Karl', 'Remy', 'Coco'],
      answer: 3,
      explanation: '<strong>Coco</strong> is Arleen\'s dog — and firmly in the CPB pet Hall of Fame.'
    },
    word: 'brilliant'
  },
  {
    day: 8,
    emoji: '📡',
    teaser: 'Behind this door: the WLS Planning manager — steady, reliable, and accompanied by Remy.',
    spotlight: {
      title: 'Malcolm Pilgrim',
      subtitle: 'Manager, WLS Planning',
      body: 'Malcolm leads the WLS Planning team — Jonathan Hu, Kevin Mao, and Simrit Singh all report to him, and that is genuinely a strong unit. Wireless planning is one of the more demanding areas of the business, and Malcolm keeps it running with the kind of calm competence that only looks easy from the outside. Also, his dog Remy is a very good boy. 🐾'
    },
    trivia: {
      question: 'Which of the following team members reports to Malcolm Pilgrim?',
      options: ['Angie Panah', 'Sapna Datta', 'Kevin Mao', 'Cindy Ma'],
      answer: 2,
      explanation: '<strong>Kevin Mao</strong> (along with Jonathan Hu and Simrit Singh) reports to Malcolm on the WLS Planning team.'
    },
    word: 'person'
  },
  {
    day: 9,
    emoji: '🧠',
    teaser: 'Behind this door: a WLS Planning strategist who makes complex wireless work look manageable.',
    spotlight: {
      title: 'Kevin Mao',
      subtitle: 'Sr. Strategy Manager, WLS Planning',
      body: 'Kevin is a Sr. Strategy Manager on Malcolm\'s WLS Planning team and one of the people who actually keeps the wireless strategy work grounded in something rigorous. The best planning is often the kind that prevents problems before they happen — and Kevin is good at that. Data in, clarity out. 📊'
    },
    trivia: {
      question: 'Kevin Mao is a Sr. Strategy Manager on which planning team?',
      options: ['IoT Planning', 'WLN Planning', 'WLS Planning', 'Strategy & Planning'],
      answer: 2,
      explanation: 'Kevin is on <strong>WLS Planning</strong> — Malcolm Pilgrim\'s team, handling wireless strategy.'
    },
    word: 'on'
  },
  {
    day: 10,
    emoji: '📊',
    teaser: 'Behind this door: a WLS Planning strategist keeping the wireless machine running smoothly.',
    spotlight: {
      title: 'Simrit Singh',
      subtitle: 'Sr. Strategy Manager, WLS Planning',
      body: 'Simrit is a Sr. Strategy Manager on Malcolm\'s WLS Planning team, and part of the trio that makes that team work. Good wireless planning requires a lot of moving parts to line up — market data, timing, strategic context — and Simrit is one of the people making sure they do. Dependable work, consistently delivered. 📡'
    },
    trivia: {
      question: 'Simrit Singh is a Sr. Strategy Manager on which planning team?',
      options: ['WLN Planning', 'IoT Planning', 'Strategy & Planning', 'WLS Planning'],
      answer: 3,
      explanation: 'Simrit is on <strong>WLS Planning</strong> — one of three Sr. Strategy Managers on Malcolm Pilgrim\'s team.'
    },
    word: 'this'
  },
  {
    day: 11,
    emoji: '🌐',
    teaser: 'Behind this door: the WLN Planning manager whose team had one of the strongest years on record.',
    spotlight: {
      title: 'Tyler Makhuza',
      subtitle: 'Manager, WLN Planning',
      body: 'Tyler leads the WLN Planning team — Cindy Ma, Angie Panah, and Kaitlyne MacPherson all report to him. The WLN team had a phenomenal 2026: the kind of year where their insights actually shifted how leadership thinks about the wireline business. Tyler\'s not the loudest person in the room, but that team\'s output speaks for itself. 💡'
    },
    trivia: {
      question: 'Which of these team members is NOT part of Tyler Makhuza\'s WLN Planning team?',
      options: ['Cindy Ma', 'Angie Panah', 'Kaitlyne MacPherson', 'Arleen Kyle Fernandez'],
      answer: 3,
      explanation: '<strong>Arleen Kyle Fernandez</strong> is on IoT Planning (Windy\'s team), not WLN. Cindy, Angie, and Kaitlyne are Tyler\'s crew.'
    },
    word: 'CPB'
  },
  {
    day: 12,
    emoji: '🔍',
    teaser: 'Behind this door: the team\'s market intelligence expert — a title that sets her apart.',
    spotlight: {
      title: 'Cindy Ma',
      subtitle: 'Sr. Market Intelligence Manager, WLN Planning',
      body: 'Everyone else is a Sr. Strategy Manager. Cindy is a Sr. <strong>Market Intelligence</strong> Manager — and that distinction actually means something. She brings the external view: what competitors are doing, what the market is signalling, what the data says about where things are heading. That perspective is genuinely rare, and Tyler\'s team is better for having it. 🌟'
    },
    trivia: {
      question: 'What is Cindy Ma\'s specific job title?',
      options: ['Sr. Strategy Manager', 'Sr. Market Research Manager', 'Sr. Market Intelligence Manager', 'Sr. Business Intelligence Manager'],
      answer: 2,
      explanation: 'Cindy\'s title is <strong>Sr. Market Intelligence Manager</strong> — the only one on the team, and a distinction she\'s earned.'
    },
    word: 'team'
  },
  {
    day: 15,
    emoji: '🚀',
    teaser: 'Behind this door: the leader of the IoT team that drove the connection growth story of the decade.',
    spotlight: {
      title: 'Windy Wijaya',
      subtitle: 'Manager, IoT Planning',
      body: 'Windy leads IoT Planning — the team that took a 25,000-connection GM program and turned it into a 667,000+ connection story over two years. That doesn\'t happen without serious leadership and a team that trusts each other. She created the conditions for Arleen, Jonathan Lum, and Sapna to do their best work. That\'s what good management looks like. 🌟'
    },
    trivia: {
      question: 'Under Windy\'s leadership, approximately how many connections did the IoT team reach?',
      options: ['100,000', '350,000', '500,000', '667,000+'],
      answer: 3,
      explanation: 'The IoT team reached <strong>667,000+ connections</strong> — growing from 25,000 at launch in just over two years. Remarkable.'
    },
    word: 'for'
  },
  {
    day: 16,
    emoji: '💡',
    teaser: 'Behind this door: the presenter who asked a question the team is still thinking about.',
    spotlight: {
      title: 'Angie Panah',
      subtitle: 'Sr. Strategy Manager, WLN Planning',
      body: 'At the November 26 Toronto meeting, Angie stood up and asked: <em>what if month-end checked itself?</em> Not hypothetically — she had actually thought it through. The room got quiet in the good way. That\'s the kind of presentation that changes how people think about what\'s possible. She\'s part of Tyler\'s WLN team and genuinely one of the team\'s most original thinkers. 🤖'
    },
    trivia: {
      question: 'What was the title of Angie Panah\'s November 26, 2026 presentation?',
      options: ['"What if the Data Cleaned Itself"', '"What if Planning Planned Itself"', '"What if Month-End Checked Itself"', '"What if Reports Wrote Themselves"'],
      answer: 2,
      explanation: '<strong>"What if Month-End Checked Itself"</strong> — a question that reframed what automation in planning could look like.'
    },
    word: 'an'
  },
  {
    day: 17,
    emoji: '🌺',
    teaser: 'Behind this door: an IoT strategist who helped drive one of the most ambitious programs in CPB history.',
    spotlight: {
      title: 'Sapna Datta',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: 'Sapna is a Sr. Strategy Manager on Windy\'s IoT Planning team — which means she\'s been part of the GM &amp; KDDI connection story from the inside. When people talk about how the team got from 25,000 to 667,000+ connections, that work didn\'t happen in a vacuum. Sapna\'s been in that room, contributing to the strategy that made it happen. 📊'
    },
    trivia: {
      question: 'Sapna Datta is a Sr. Strategy Manager on which planning team?',
      options: ['WLS Planning', 'WLN Planning', 'Strategy & Planning', 'IoT Planning'],
      answer: 3,
      explanation: 'Sapna is on <strong>IoT Planning</strong> — Windy Wijaya\'s team, right at the centre of the connection growth story.'
    },
    word: 'unforgettable'
  },
  {
    day: 18,
    emoji: '🎄',
    teaser: 'The final door. The last word. The complete 14-word thank-you message. Open it.',
    spotlight: {
      title: '🎄 That\'s the whole message.',
      subtitle: 'From the CPB S&P leadership team',
      body: 'That\'s the message. All 14 words, all 14 doors, all 14 people on this team.<br><br>This team went from <strong>25,000 to 667,197 connections</strong>. You delivered three major team meetings, presented to leadership, automated month-end, did a scavenger hunt in Toronto, and still had time to introduce your pets to the whole group.<br><br>It\'s been a genuinely unforgettable year. ❤️'
    },
    trivia: {
      question: 'How many connections did the CPB team reach by the end of 2026?',
      options: ['212,843', '450,000', '667,197', '750,000'],
      answer: 2,
      explanation: '<strong>667,197 connections</strong> — the number that capped off two extraordinary years of work by an extraordinary team.'
    },
    word: 'year!'
  }
];
