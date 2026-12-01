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
      question: 'What is the name of Malcolm Pilgrim\'s dog?',
      options: ['Karl', 'Remy', 'Coco', 'Ruff'],
      answer: 1,
      explanation: '<strong>Remy</strong> is Malcolm\'s dog — and reportedly very aware of how good a boy he is.'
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
    teaser: 'Behind this door: a hidden gem hunter with Pocketful of Sunshine energy and the best travel itinerary you\'ve never seen.',
    spotlight: {
      title: 'Simrit Singh',
      subtitle: 'Sr. Strategy Manager, WLS Planning',
      body: 'Simrit keeps the wireless strategy work honest — data-driven, market-aware, never flashy. Off the clock she\'s a dedicated traveller hunting down hidden gems with a meticulously planned itinerary. Her GOAT vacation spot: Plitvice Lakes National Park in Croatia. Walk-up song: "Pocketful of Sunshine" by Natasha Bedingfield. Pre-game meal: tacos, followed by bubble tea. This is a person who has figured things out. 🌞'
    },
    trivia: {
      question: 'What is Simrit Singh\'s GOAT vacation destination?',
      options: ['Santorini, Greece', 'Bali, Indonesia', 'Plitvice Lakes National Park, Croatia', 'The Amalfi Coast, Italy'],
      answer: 2,
      explanation: '<strong>Plitvice Lakes National Park in Croatia</strong> — a genuinely stunning choice, and exactly the kind of hidden gem Simrit seeks out.'
    },
    word: 'this'
  },
  {
    day: 11,
    emoji: '🌐',
    teaser: 'Behind this door: someone who swam at the lip of Victoria Falls — then bungee jumped the same afternoon.',
    spotlight: {
      title: 'Tyler Makhuza',
      subtitle: 'Manager, WLN Planning',
      body: 'Tyler once swam in Devil\'s Pool at the very edge of Victoria Falls — then bungee jumped the same afternoon. His words: "it\'s been spreadsheets and safe bets ever since." Walk-up song: "Viva la Vida." On big days he runs on adrenaline and coffee — no pre-game meal required. The WLN team had one of its best years ever in 2026, and Tyler creates the kind of environment where good ideas surface and actually get done. ☕'
    },
    trivia: {
      question: 'After swimming at the lip of Victoria Falls, what did Tyler Makhuza do the same day?',
      options: ['Took a helicopter tour', 'Went zip-lining', 'Bungee jumped', 'Went straight back to the hotel'],
      answer: 2,
      explanation: 'Tyler <strong>bungee jumped</strong> the same day — after already swimming in Devil\'s Pool at the edge of Victoria Falls. It\'s been spreadsheets and safe bets ever since.'
    },
    word: 'CPB'
  },
  {
    day: 12,
    emoji: '🔍',
    teaser: 'Behind this door: someone with a perfect sense of direction in cities she\'s never visited — and a talent for getting lost at home.',
    spotlight: {
      title: 'Cindy Ma',
      subtitle: 'Sr. Market Intelligence Manager, WLN Planning',
      body: 'Everyone else is a Sr. Strategy Manager. Cindy is a Sr. <strong>Market Intelligence</strong> Manager — and that distinction actually means something. She brings the external view: what competitors are doing, what the market is signalling, what the data says about where things are heading. Fun fact: Cindy has an extraordinary sense of direction in cities she\'s never visited before — but somehow manages to get lost in places she knows well. GOAT vacation: Machu Picchu. Walk-up song: "The Nights." 🗺️'
    },
    trivia: {
      question: 'What is Cindy Ma\'s curious navigation quirk?',
      options: ['Gets lost everywhere equally', 'Perfect sense of direction in unfamiliar cities, but gets lost in familiar ones', 'Can only navigate using food landmarks', 'Needs music playing to navigate correctly'],
      answer: 1,
      explanation: '<strong>Perfect sense of direction in cities she\'s never visited — but gets lost in places she knows well.</strong> Cindy contains multitudes.'
    },
    word: 'team'
  },
  {
    day: 15,
    emoji: '🚀',
    teaser: 'Behind this door: someone who grew up in a house surrounded by rice paddy farms — and knows how to watch something grow.',
    spotlight: {
      title: 'Windy Wijaya',
      subtitle: 'Manager, IoT Planning',
      body: 'Windy grew up in a house surrounded by rice paddy farms — which perhaps explains the patience and perspective it takes to watch something grow from almost nothing into something remarkable. Under her leadership, a 25,000-connection program became a 667,000+ connection story in just two years. Walk-up song: "Black Swan." GOAT vacation: Tokyo. Pre-game meal: noodle. Home turf: Port Moody. 🌾'
    },
    trivia: {
      question: 'What unique setting did Windy Wijaya grow up around?',
      options: ['A coastal fishing village', 'A mountain tea plantation', 'A house surrounded by rice paddy farms', 'A city night market district'],
      answer: 2,
      explanation: 'Windy grew up in a <strong>house surrounded by rice paddy farms</strong> — excellent context for someone who knows how to grow something from scratch.'
    },
    word: 'for'
  },
  {
    day: 16,
    emoji: '💡',
    teaser: 'Behind this door: the presenter who asked a question the team is still thinking about — and her cat has an official job title.',
    spotlight: {
      title: 'Angie Panah',
      subtitle: 'Sr. Strategy Manager, WLN Planning',
      body: 'At the November 26 Toronto meeting, Angie stood up and asked: <em>what if month-end checked itself?</em> Not hypothetically — she had actually thought it through. The room got quiet in the good way. Fun fact: Angie is constantly snacking or eating something. Her cat Ms Mew has taken full professional advantage of this — serving as Senior Snack Strategic Advisor, aggressively lobbying for a third breakfast, and conducting ongoing bowl-depth audits. Walk-up song: "Mi Chico" by DJ Goja. Home turf: Nun\'s Island. 🐱'
    },
    trivia: {
      question: 'What is Ms Mew\'s official job title?',
      options: ['Chief Treat Acquisition Officer', 'Director of Feline Operations', 'Senior Snack Strategic Advisor', 'VP of Nap Compliance'],
      answer: 2,
      explanation: '<strong>Senior Snack Strategic Advisor</strong> — a title Ms Mew takes very seriously, especially the part about lobbying for a third breakfast.'
    },
    word: 'an'
  },
  {
    day: 17,
    emoji: '🌺',
    teaser: 'Behind this door: a strategist whose name means Dream — and whose walk-up song is When Doves Cry.',
    spotlight: {
      title: 'Sapna Datta',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: 'Sapna has been part of the IoT connection story from the inside — the kind of work that shows up in the numbers but rarely gets called out by name. Getting from 25,000 to 667,000+ connections is a headline, but behind that headline is a lot of careful strategy work, and Sapna\'s been contributing to it since her rookie year: 2012. Fun fact: her name means Dream. Walk-up song: "When Doves Cry" by Prince. GOAT vacation: Hawaii. Home turf: Vaughan, ON. 🕊️'
    },
    trivia: {
      question: 'What does Sapna Datta\'s name mean?',
      options: ['Star', 'Joy', 'Dream', 'Light'],
      answer: 2,
      explanation: 'Sapna means <strong>Dream</strong> — and her walk-up song is "When Doves Cry" by Prince, which only adds to the mystique.'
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
