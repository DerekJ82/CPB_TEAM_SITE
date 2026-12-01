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
      body: 'Jonathan is one of those rare planners who makes a dense dashboard actually enjoyable to look at. At the July 2026 team meeting he presented his dashboard work and genuinely got the room leaning forward — which is not a small feat for a planning meeting! 🧠'
    },
    trivia: {
      question: 'At which 2026 CPB meeting did Jonathan Hu present his dashboard work?',
      options: ['April Innovation Meeting', 'June Growth Meeting', 'July Team Meeting', 'November Toronto Meeting'],
      answer: 2,
      explanation: 'Jonathan presented at the <strong>July 2026 Team Meeting</strong> — and by all accounts, the dashboards were excellent.'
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
      body: 'Yes, Jonathan actually won the Showcase Showdown on The Price is Right. His walk-up song is "Back on 74" by Jungle, he\'s a Montreal local, he loves Korean short ribs, and he joined the IoT team in 2024. The energy he brings to that team is real and it shows. 🎙️'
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
      body: 'Kaitlyne is on the WLN Planning team and had a genuinely standout year in 2026 — the kind of year where her work quietly showed up in some of the team\'s strongest outputs. She\'s also the proud owner of <strong>Adora &amp; Vida</strong>. If you haven\'t seen their photos, that is a gap worth fixing immediately. 🐾'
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
    teaser: 'Behind this door: a multi-product strategist at the heart of the Multi-Suite, CBS and Intello growth story — and owner of Coco.',
    spotlight: {
      title: 'Arleen Kyle Fernandez',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: 'Arleen has been right in the middle of some of our adjacent portfolios\' growth stories — the kind of multi-product work that defined what this team could actually do. She\'s helped push numbers that would have seemed wild just two years ago. Also: her dog Coco is adorable. 🐾'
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
      body: 'Malcolm brings the kind of calm to wireless planning that makes difficult work look routine. WLS is one of the most demanding parts of the CPB portfolio — high volume, high stakes — and Malcolm navigates it without drama. That\'s rarer than it sounds. Also, his dog Remy is a very good boy and absolutely knows it. 🐾'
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
      body: 'Simrit keeps the wireless strategy work honest — in a space where the data can go in a lot of directions, she\'s one of the people who makes sure the analysis lines up with what\'s actually happening in the market. Consistently solid, never flashy, exactly the kind of work that keeps everything else on track. 📡'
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
      body: 'Tyler doesn\'t need to be the loudest person in the room to have an outsized impact — which is a genuinely rare quality in a manager. The WLN team had one of its best years ever in 2026, and a big part of that is because Tyler creates the kind of environment where good ideas can surface and actually get done. 💡'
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
      body: 'Everyone else is a Sr. Strategy Manager. Cindy is a Sr. <strong>Market Intelligence</strong> Manager — and that distinction actually means something. She brings the external view: what competitors are doing, what the market is signalling, what the data says about where things are heading. That perspective is genuinely rare, and she\'s built a real edge in knowing where to look. 🌟'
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
      body: 'Windy leads the IoT team that took a 25,000-connection program and turned it into a 667,000+ connection story in just two years. That doesn\'t happen by accident — it happens when someone creates the right conditions for people to do their best work, and that\'s exactly what Windy does. It\'s one of the better CPB stories of the decade. 🌟'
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
      body: 'At the November 26 Toronto meeting, Angie stood up and asked: <em>what if month-end checked itself?</em> Not hypothetically — she had actually thought it through. The room got quiet in the good way. That\'s the kind of presentation that changes how people think about what\'s possible. Genuinely one of the team\'s most original thinkers — and owner of Ms Mew, who reportedly has no opinions about month-end close. 🐱'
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
      body: 'Sapna has been part of the IoT connection story from the inside — the kind of work that shows up in the numbers but rarely gets called out by name. Getting from 25,000 to 667,000+ connections is a headline, but behind that headline is a lot of detailed, careful strategy work, and Sapna\'s been contributing to it from the start. 📊'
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
