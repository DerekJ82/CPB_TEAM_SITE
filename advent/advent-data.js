/* ============================================================
   CPB ADVENT CALENDAR 2026 — 14-Day Config (weekdays only)
   Dec 1 = Tuesday. Weekday dates: Dec 1–4, 7–11, 14–18
   (skips Dec 5–6 Sat–Sun and Dec 12–13 Sat–Sun)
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
      body: 'Jonathan is one of those rare planners who makes a dense dashboard actually enjoyable to look at. At the July 2026 team meeting he presented his dashboard work and genuinely got the room leaning forward — which is not a small feat for a planning meeting. Walk-up song: "All-Star" by Smash Mouth. Fun fact: Jonathan almost became an American Citizen on two separate occasions. Very happy to be in Canada. 🧠'
    },
    trivia: {
      question: 'What is Jonathan Hu\'s baseball card fun fact?',
      options: ['He once drove across Canada in a weekend', 'He almost became an American Citizen on two separate occasions', 'He holds a black belt in taekwondo', 'He once ran a marathon on three hours of sleep'],
      answer: 1,
      explanation: 'Jonathan almost became an <strong>American Citizen</strong> — twice. Very happy to be in Canada. 🍁'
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
      body: 'Kyle does a lot of the work that doesn\'t fit cleanly into any one team\'s lane — complex, cross-functional stuff that requires knowing how the whole machine works. If a tricky initiative got done this year, Kyle was probably involved somewhere. Walk-up song: "Burn It to the Ground." Fun fact: Kyle witnessed the Blue Jays win and lose a World Series in person — both sides of history. Also: his dog is named Karl. 🐾'
    },
    trivia: {
      question: 'What is Kyle Sakaguchi\'s baseball card fun fact?',
      options: ['He once hit a hole-in-one at St Andrews Links', 'He\'s hiked every major trail in Bromont QC', 'He witnessed the Blue Jays win and lose a World Series in person', 'He once caught a foul ball at three consecutive games'],
      answer: 2,
      explanation: 'Kyle witnessed the <strong>Blue Jays win and lose a World Series in person</strong> — both sides of the coin, in the building.'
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
      body: 'Kaitlyne had a genuinely standout year in 2026 — the kind of year where her work quietly showed up in some of the team\'s strongest outputs. Walk-up song: "Believer" by Imagine Dragons. GOAT vacation: Greece. Fun fact: she has stood under and on top of 12.5 million year old boulders. This is apparently just something Kaitlyne does. Also: she\'s the proud owner of <strong>Adora &amp; Vida</strong>. 🐾'
    },
    trivia: {
      question: 'What is Kaitlyne MacPherson\'s most random fun fact?',
      options: ['She\'s hiked every UNESCO World Heritage Site in Europe', 'She can name every country\'s capital from memory', 'She\'s stood under and on top of 12.5 million year old boulders', 'She has completed the Camino de Santiago twice'],
      answer: 2,
      explanation: 'Kaitlyne has stood under <em>and</em> on top of <strong>12.5 million year old boulders</strong>. As random fun facts go, that\'s hard to top.'
    },
    word: 'every'
  },
  {
    day: 7,
    emoji: '💫',
    teaser: 'Behind this door: a multi-product strategist at the heart of the Multi-Suite, CBS and Intello growth story — and owner of Coco.',
    spotlight: {
      title: 'Arleen Kyle Fernandez',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: 'Arleen has been right in the middle of some of our adjacent portfolios\' growth stories — the kind of multi-product work that defined what this team could actually do. She\'s helped push numbers that would have seemed wild just two years ago. Walk-up song: "Never Say Never" by Justin Bieber. Fun fact: "once upon a time, a big cockroach kissed me" — Arleen\'s exact words. She has taken sensible precautions ever since. Also: her dog Coco is adorable. 🐾'
    },
    trivia: {
      question: 'What is Arleen Kyle Fernandez\'s most memorable fun fact?',
      options: ['She once found a four-leaf clover in every province she\'s visited', 'She can identify any coffee roast by taste alone', 'A cockroach once kissed her — and she\'s never opened her mouth near a bug since', 'She once survived three days camping on just granola bars'],
      answer: 2,
      explanation: '"Once upon a time, a big cockroach kissed me!" — <strong>Arleen\'s exact words.</strong> She has taken sensible precautions ever since.'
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
      body: 'Malcolm brings the kind of calm to wireless planning that makes difficult work look routine. WLS is one of the most demanding parts of the CPB portfolio — high volume, high stakes — and Malcolm navigates it without drama. That\'s rarer than it sounds. Walk-up song: "Self Care" by Mac Miller. GOAT vacation: Kenyan Safari. Fun fact: Malcolm shares a birthday with his son, and his daughter\'s birthday is three days later. Also: his dog Remy is a very good boy. 🐾'
    },
    trivia: {
      question: 'What makes Malcolm Pilgrim\'s family birthday calendar uniquely chaotic?',
      options: ['His entire family was born in the same week in December', 'He shares a birthday with his son, and his daughter\'s is three days later', 'Every family member has a birthday in a different month', 'His birthday falls on February 29th'],
      answer: 1,
      explanation: 'Malcolm shares a birthday with his son — and his daughter\'s is <strong>three days later</strong>. The birthday cake budget for that stretch must be substantial.'
    },
    word: 'person'
  },
  {
    day: 9,
    emoji: '🧠',
    teaser: 'Behind this door: a strategist whose GOAT vacation is Antarctica — and whose pre-game meal is McDonald\'s.',
    spotlight: {
      title: 'Kevin Mao',
      subtitle: 'Sr. Strategy Manager, WLS Planning',
      body: 'Kevin keeps the wireless strategy work grounded in rigorous analysis — data in, clarity out. Walk-up song: "Style" by Taylor Swift. GOAT vacation: Antarctica. Not the Maldives. Not Tokyo. Antarctica. Pre-game meal: McDonald\'s, no notes. Rookie card year: 2026, which makes the quality of his work even more impressive. 🍟'
    },
    trivia: {
      question: 'What is Kevin Mao\'s GOAT vacation destination?',
      options: ['The Maldives', 'Iceland', 'Patagonia', 'Antarctica'],
      answer: 3,
      explanation: '<strong>Antarctica.</strong> Not Cancún. Not Paris. Antarctica. Kevin Mao, everyone.'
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
    day: 14,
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
