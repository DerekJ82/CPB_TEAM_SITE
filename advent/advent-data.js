/* ============================================================
   CPB ADVENT CALENDAR 2026 — 24-Day Config
   Edit this file to update spotlights, trivia, and words.
   Each entry maps to one December door (day 1 → Dec 1).
   ============================================================ */

const ADVENT_DATA = [
  {
    day: 1,
    emoji: '🏒',
    teaser: 'Behind this door: a spotlight on the person who started it all — and a hidden athletic secret from 1993.',
    spotlight: {
      title: 'Spotlight: Derek Johnson',
      subtitle: 'Director, CPB S&P',
      body: 'Derek built CPB S&P from the ground up and has led the team through one of the most remarkable growth stories in the company\'s history. Fun fact that might surprise you: before conquering telecom strategy, Derek was a <strong>1993 Mosquito Provincial Champion</strong>. The competitive drive clearly never left. 🏆'
    },
    trivia: {
      question: 'In what year did Derek win a Mosquito Provincial Championship?',
      options: ['1988', '1990', '1993', '1996'],
      answer: 2,
      explanation: 'Derek won the Mosquito Provincial Championship in <strong>1993</strong> — an early sign of the championship-level leadership to come.'
    },
    word: 'Thank'
  },
  {
    day: 2,
    emoji: '🐾',
    teaser: 'Behind this door: the CPB team\'s most beloved member. Hint — four paws, zero spreadsheets.',
    spotlight: {
      title: 'Spotlight: Ruff',
      subtitle: 'Chief Barketing Officer, CPB S&P',
      body: 'Ruff joined the CPB S&P team on September 8, 2025 and hasn\'t left Derek\'s side since. He specialises in <strong>morale-boosting zoomies</strong>, strategic napping, and unconditional positive regard. Currently negotiating for a treat allowance in the next budget cycle. His calendar is surprisingly full. 🐕'
    },
    trivia: {
      question: 'What is Ruff\'s official job title on the CPB team?',
      options: ['Chief Paw Officer', 'VP of Strategic Napping', 'Chief Barketing Officer', 'Director of Tail Operations'],
      answer: 2,
      explanation: 'Ruff holds the distinguished title of <strong>Chief Barketing Officer</strong> — a role he takes very seriously.'
    },
    word: 'you'
  },
  {
    day: 3,
    emoji: '🎰',
    teaser: 'Behind this door: a true TV game show legend on the IoT team. His walk-up song? Jungle. His win? Legendary.',
    spotlight: {
      title: 'Spotlight: Jonathan Lum',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: 'Jonathan Lum is a man of many talents: sharp strategist, Montreal local, devoted fan of Korean short ribs, and — most impressively — a <strong>winner of the Showcase Showdown on The Price is Right</strong>. His walk-up song is "Back on 74" by Jungle, which is exactly the energy the IoT team needs. Rookie year: 2024. 🎙️'
    },
    trivia: {
      question: 'What did Jonathan Lum famously win on The Price is Right?',
      options: ['The Big Wheel spin', 'A new car', 'The Showcase Showdown', 'Plinko jackpot'],
      answer: 2,
      explanation: 'Jonathan won the <strong>Showcase Showdown</strong> — an achievement that immediately earns him lifetime MVP status at any team event.'
    },
    word: 'to'
  },
  {
    day: 4,
    emoji: '🚀',
    teaser: 'Behind this door: the starting gun moment — a number that launched a two-year growth story.',
    spotlight: {
      title: 'Milestone: GM Launch',
      subtitle: 'January 2024',
      body: 'January 2024 marked the official start of the GM IoT program — the CPB team celebrated <strong>25,000 connections</strong>. It felt big at the time. It was only the beginning. What followed was two years of relentless growth, smart strategy, and a team that refused to settle. 📈'
    },
    trivia: {
      question: 'How many connections marked the GM launch milestone in January 2024?',
      options: ['10,000', '25,000', '50,000', '100,000'],
      answer: 1,
      explanation: 'The GM program launched with <strong>25,000 connections</strong> in January 2024 — a number that would grow more than 26× over the next two years.'
    },
    word: 'every'
  },
  {
    day: 5,
    emoji: '⭐',
    teaser: 'Behind this door: a Sr. Strategy Manager who reports directly to the top — and keeps the whole machine running.',
    spotlight: {
      title: 'Spotlight: Kyle Sakaguchi',
      subtitle: 'Sr. Strategy Manager',
      body: 'Kyle Sakaguchi is a Sr. Strategy Manager and <strong>direct report to Derek</strong>, sitting at the intersection of leadership and execution. Kyle\'s work spans the team\'s most complex cross-functional initiatives, bridging strategy and delivery in ways that make everything else possible. 🌟'
    },
    trivia: {
      question: 'Kyle Sakaguchi reports directly to which CPB leader?',
      options: ['Malcolm Pilgrim', 'Tyler Makhuza', 'Derek Johnson', 'Windy Wijaya'],
      answer: 2,
      explanation: 'Kyle reports directly to <strong>Derek Johnson</strong>, Director of CPB S&P — a key strategic role in the team structure.'
    },
    word: 'single'
  },
  {
    day: 6,
    emoji: '📡',
    teaser: 'Behind this door: the leader of WLS Planning — and a proud pet owner you\'ll want to meet.',
    spotlight: {
      title: 'Spotlight: Malcolm Pilgrim',
      subtitle: 'Manager, WLS Planning',
      body: 'Malcolm Pilgrim leads the <strong>WLS Planning</strong> team, with Jonathan Hu, Kevin Mao, and Simrit Singh reporting to him. His portfolio covers Wireless planning — one of the most dynamic and high-stakes areas of the business. Malcolm is also a proud pet parent (Remy says hello 🐾).'
    },
    trivia: {
      question: 'Which portfolio does Malcolm Pilgrim manage?',
      options: ['IoT Planning', 'WLN Planning', 'WLS Planning', 'Strategy & Planning'],
      answer: 2,
      explanation: '<strong>WLS Planning</strong> (Wireless) is Malcolm\'s domain — a team known for rigorous analysis and consistent delivery.'
    },
    word: 'brilliant'
  },
  {
    day: 7,
    emoji: '🌐',
    teaser: 'Behind this door: the leader of WLN Planning — whose team had one of the strongest years in 2026.',
    spotlight: {
      title: 'Spotlight: Tyler Makhuza',
      subtitle: 'Manager, WLN Planning',
      body: 'Tyler Makhuza leads the <strong>WLN Planning</strong> team with Cindy Ma, Angie Panah, and Kaitlyne MacPherson. His team handles Wireline planning and has delivered some of the most impactful strategic insights of 2026 — including insights that changed how leadership views the business. 💡'
    },
    trivia: {
      question: 'Which portfolio does Tyler Makhuza manage?',
      options: ['WLS Planning', 'IoT Planning', 'WLN Planning', 'Market Intelligence'],
      answer: 2,
      explanation: '<strong>WLN Planning</strong> (Wireline) is Tyler\'s team — producing insights that have been central to CPB\'s 2026 strategic story.'
    },
    word: 'person'
  },
  {
    day: 8,
    emoji: '🌐',
    teaser: 'Behind this door: the IoT team leader whose portfolio drove the connection growth story of the decade.',
    spotlight: {
      title: 'Spotlight: Windy Wijaya',
      subtitle: 'Manager, IoT Planning',
      body: 'Windy Wijaya leads the <strong>IoT Planning</strong> team with Arleen Kyle Fernandez, Jonathan Lum, and Sapna Datta. Under Windy\'s leadership, the IoT team has been at the front lines of the GM and KDDI connection growth story — the program that redefined what CPB is capable of. 🚀'
    },
    trivia: {
      question: 'Which portfolio does Windy Wijaya manage?',
      options: ['WLS Planning', 'WLN Planning', 'IoT Planning', 'Customer Planning'],
      answer: 2,
      explanation: '<strong>IoT Planning</strong> is Windy\'s domain — ground zero for the connection growth story that defined 2026.'
    },
    word: 'on'
  },
  {
    day: 9,
    emoji: '💡',
    teaser: 'Behind this door: the November 26 presenter who made us ask "what if planning planned itself?"',
    spotlight: {
      title: 'Spotlight: Angie Panah',
      subtitle: 'Sr. Strategy Manager, WLN Planning',
      body: 'At the November 26, 2026 Toronto team meeting, <strong>Angie Panah</strong> brought the house down with her presentation. She showed us what the future of planning could look like if automation does the heavy lifting — a genuinely thought-provoking vision for the team\'s next chapter. 🤖✨'
    },
    trivia: {
      question: 'What was the title of Angie Panah\'s November 26, 2026 presentation?',
      options: ['"What if the Data Cleaned Itself"', '"What if Month-End Checked Itself"', '"What if Planning Planned Itself"', '"What if Reports Wrote Themselves"'],
      answer: 1,
      explanation: 'Angie\'s presentation was titled <strong>"What if Month-End Checked Itself"</strong> — a question that got everyone thinking differently about automation in planning.'
    },
    word: 'this'
  },
  {
    day: 10,
    emoji: '📊',
    teaser: 'Behind this door: the connection count that showed KDDI joining the party was a game-changer.',
    spotlight: {
      title: 'Milestone: 212,843 Connections',
      subtitle: 'December 2024',
      body: 'By December 2024, the CPB team had reached <strong>212,843 connections</strong> — a massive leap from the 25,000 at launch. The addition of KDDI mid-year changed the trajectory of the entire program. What started as a GM story was now becoming something much bigger. The rocket ship had found its boosters. 🛸'
    },
    trivia: {
      question: 'How many total connections had been reached by December 2024?',
      options: ['100,000', '150,000', '212,843', '300,000'],
      answer: 2,
      explanation: '<strong>212,843 connections</strong> by December 2024 — nearly 9× the launch number in under a year, thanks in large part to KDDI joining mid-year.'
    },
    word: 'CPB'
  },
  {
    day: 11,
    emoji: '🐾',
    teaser: 'Behind this door: the extended CPB family — four-legged edition. Prepare for peak cuteness.',
    spotlight: {
      title: 'Furry Friends Friday 🐾',
      subtitle: 'The Real MVPs',
      body: 'The CPB team is home to some truly legendary pets: <strong>Ruff</strong> (Chief Barketing Officer), <strong>Coco</strong> (Arleen\'s), <strong>Remy</strong> (Malcolm\'s), <strong>Adora & Vida</strong> (Kaitlyne\'s), and <strong>Karl</strong> (Kyle\'s). They\'ve provided emotional support through every tight deadline and budget cycle. Here\'s to the real MVPs. 🏆'
    },
    trivia: {
      question: 'How many team pets are featured in the EPB Team Site\'s Furry Friends section?',
      options: ['3', '4', '5 or more', '2'],
      answer: 2,
      explanation: 'The site features <strong>5+ team pets</strong>: Ruff, Coco, Remy, Adora & Vida, and Karl — a full starting lineup of furry CPB talent.'
    },
    word: 'team'
  },
  {
    day: 12,
    emoji: '🗺️',
    teaser: 'Behind this door: a city, a gathering, a land acknowledgement, and a legendary scavenger hunt.',
    spotlight: {
      title: 'Toronto All-Hands: Nov 26, 2026',
      subtitle: 'Toronto, Ontario',
      body: 'The November 26, 2026 team meeting brought CPB S&P together <strong>in-person in Toronto</strong>. The day included a land acknowledgement, Angie\'s standout presentation, key planning dates, budget highlights, and of course — a team scavenger hunt hosted by Derek. One of the best days of the year. 🏆'
    },
    trivia: {
      question: 'Where was the November 2026 CPB team all-hands meeting held?',
      options: ['Vancouver, BC', 'Calgary, AB', 'Toronto, ON', 'Montréal, QC'],
      answer: 2,
      explanation: 'The November 2026 all-hands was held in <strong>Toronto, Ontario</strong> — bringing the full team together in person for a memorable day.'
    },
    word: 'for'
  },
  {
    day: 13,
    emoji: '📈',
    teaser: 'Behind this door: a Sr. Strategy Manager who made dashboards look like art at the July AMA.',
    spotlight: {
      title: 'Spotlight: Jonathan Hu',
      subtitle: 'Sr. Strategy Manager, WLS Planning',
      body: '<strong>Jonathan Hu</strong> is a Sr. Strategy Manager on Malcolm\'s WLS Planning team. Jonathan presented dashboard work at the July 2026 AMA meeting, showcasing how data visualization can tell a story as clearly as any slide deck. He\'s been a steady analytical force throughout a year full of pivotal decisions. 🧠'
    },
    trivia: {
      question: 'At which 2026 CPB meeting did Jonathan Hu present his dashboard work?',
      options: ['April Innovation Meeting', 'June Growth Meeting', 'July AMA Meeting', 'November Toronto Meeting'],
      answer: 2,
      explanation: 'Jonathan presented at the <strong>July 2026 AMA Meeting</strong>, where he showcased his dashboard work alongside fellow presenter Jonathan Lum.'
    },
    word: 'your'
  },
  {
    day: 14,
    emoji: '🧠',
    teaser: 'Behind this door: a sharp mind on the WLS team who turns data complexity into actionable wireless strategy.',
    spotlight: {
      title: 'Spotlight: Kevin Mao',
      subtitle: 'Sr. Strategy Manager, WLS Planning',
      body: '<strong>Kevin Mao</strong> is a Sr. Strategy Manager on Malcolm Pilgrim\'s WLS Planning team. Kevin\'s work has been integral to translating data insights into actionable wireless strategy throughout 2026\'s most pivotal planning cycles — consistently delivering clarity when it was needed most. 📡'
    },
    trivia: {
      question: 'Kevin Mao is part of which manager\'s planning team?',
      options: ['Tyler Makhuza', 'Windy Wijaya', 'Malcolm Pilgrim', 'Kyle Sakaguchi'],
      answer: 2,
      explanation: 'Kevin reports to <strong>Malcolm Pilgrim</strong> as part of the WLS (Wireless) Planning team.'
    },
    word: 'grit,'
  },
  {
    day: 15,
    emoji: '🔍',
    teaser: 'Behind this door: the team\'s market intelligence expert — with a unique title to match.',
    spotlight: {
      title: 'Spotlight: Cindy Ma',
      subtitle: 'Sr. Market Intelligence Manager, WLN Planning',
      body: '<strong>Cindy Ma</strong> holds the unique title of <strong>Sr. Market Intelligence Manager</strong> on Tyler Makhuza\'s WLN Planning team. Market intelligence is the foundation of great strategy, and Cindy brings that intelligence — sharp, timely, and grounded in real insight — to every conversation she\'s part of. 🌟'
    },
    trivia: {
      question: 'What is Cindy Ma\'s specific role title (not Sr. Strategy Manager)?',
      options: ['Sr. Data Manager', 'Sr. Market Intelligence Manager', 'Sr. Research Manager', 'Sr. Business Intelligence Manager'],
      answer: 1,
      explanation: 'Cindy\'s title is <strong>Sr. Market Intelligence Manager</strong> — a specialisation that makes her a unique asset on Tyler\'s team.'
    },
    word: 'humour,'
  },
  {
    day: 16,
    emoji: '🌟',
    teaser: 'Behind this door: a Sr. Strategy Manager on Tyler\'s WLN team who had a standout 2026.',
    spotlight: {
      title: 'Spotlight: Kaitlyne MacPherson',
      subtitle: 'Sr. Strategy Manager, WLN Planning',
      body: '<strong>Kaitlyne MacPherson</strong> is a Sr. Strategy Manager on Tyler Makhuza\'s WLN Planning team. The WLN crew had a phenomenal year in 2026, with Kaitlyne\'s contributions woven into some of the team\'s strongest strategic outputs. She is also the proud owner of Adora & Vida. 🐾'
    },
    trivia: {
      question: 'Kaitlyne MacPherson reports to which CPB manager?',
      options: ['Malcolm Pilgrim', 'Windy Wijaya', 'Tyler Makhuza', 'Derek Johnson'],
      answer: 2,
      explanation: 'Kaitlyne reports to <strong>Tyler Makhuza</strong> as part of the WLN (Wireline) Planning team.'
    },
    word: 'creativity,'
  },
  {
    day: 17,
    emoji: '💫',
    teaser: 'Behind this door: a frontline IoT strategist and proud owner of team pet Coco.',
    spotlight: {
      title: 'Spotlight: Arleen Kyle Fernandez',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: '<strong>Arleen Kyle Fernandez</strong> is a Sr. Strategy Manager on Windy Wijaya\'s IoT Planning team. Arleen has been at the front lines of the GM and KDDI connection growth story — the program that defined what CPB S&P could achieve. She\'s also the proud owner of Coco, the second most famous CPB pet. 🐾'
    },
    trivia: {
      question: 'Arleen Kyle Fernandez is part of which CPB planning team?',
      options: ['WLS Planning', 'WLN Planning', 'IoT Planning', 'Digital Planning'],
      answer: 2,
      explanation: 'Arleen is on <strong>IoT Planning</strong> under Windy Wijaya — the team at the core of the GM & KDDI connection growth story.'
    },
    word: 'and'
  },
  {
    day: 18,
    emoji: '🌺',
    teaser: 'Behind this door: a sharp IoT analyst who helped the team navigate a rapidly scaling portfolio.',
    spotlight: {
      title: 'Spotlight: Sapna Datta',
      subtitle: 'Sr. Strategy Manager, IoT Planning',
      body: '<strong>Sapna Datta</strong> is a Sr. Strategy Manager on Windy Wijaya\'s IoT Planning team. Sapna\'s analytical sharpness has helped the CPB team navigate the genuine complexity of a rapidly scaling connection portfolio — doing so calmly, accurately, and without missing a beat throughout a demanding year. ✨'
    },
    trivia: {
      question: 'Sapna Datta belongs to which CPB manager\'s team?',
      options: ['Malcolm Pilgrim', 'Tyler Makhuza', 'Windy Wijaya', 'Kyle Sakaguchi'],
      answer: 2,
      explanation: 'Sapna is on <strong>Windy Wijaya\'s IoT Planning team</strong> — a team that had one of the most consequential years in the team\'s history.'
    },
    word: 'all'
  },
  {
    day: 19,
    emoji: '🎯',
    teaser: 'Behind this door: the CPB team\'s product thinker — a rare role that blends planning and product strategy.',
    spotlight: {
      title: 'Spotlight: Simrit Singh',
      subtitle: 'Sr. Product Manager, WLS Planning',
      body: '<strong>Simrit Singh</strong> holds the title of <strong>Sr. Product Manager</strong> on Malcolm Pilgrim\'s WLS Planning team — a product mindset in a planning function is a rare superpower. Simrit has applied that lens throughout 2026 to bring structure and clarity to some of the team\'s most complex deliverables. 🚀'
    },
    trivia: {
      question: 'What is Simrit Singh\'s specific role title?',
      options: ['Sr. Strategy Manager', 'Sr. Project Manager', 'Sr. Product Manager', 'Sr. Planning Manager'],
      answer: 2,
      explanation: 'Simrit\'s title is <strong>Sr. Product Manager</strong> — the only product-focused role on the CPB S&P team, embedded in Malcolm\'s WLS Planning group.'
    },
    word: 'the'
  },
  {
    day: 20,
    emoji: '🛸',
    teaser: 'Behind this door: the milestone that proved this wasn\'t a fluke — over half a million and climbing.',
    spotlight: {
      title: 'Milestone: 564,083 Connections',
      subtitle: 'July 2026',
      body: 'By July 2026, the CPB team had surpassed <strong>564,083 connections</strong> — smashing through the half-million mark and proving the growth story had real legs. By August it was 615,590. The rocket ship was not just on course — it was accelerating. 🚀 From 25,000 to over half a million in under three years.'
    },
    trivia: {
      question: 'How many total GM & KDDI connections had been reached by July 2026?',
      options: ['450,000', '500,000', '564,083', '615,590'],
      answer: 2,
      explanation: '<strong>564,083 connections</strong> by July 2026 — well past the half-million mark, with August already pushing it to 615,590.'
    },
    word: 'late-night'
  },
  {
    day: 21,
    emoji: '🕹️',
    teaser: 'Behind this door: a fun fact about this very site — did you know there are four full games hidden inside?',
    spotlight: {
      title: 'Hidden Feature: The EPB Arcade 🎮',
      subtitle: 'Four Games, One Team',
      body: 'The EPB Team Site is home to a full <strong>Arcade with four custom-built games</strong>: 🚗 GM Connections Rally, 🏃 CPB Endless Runner, 🐸 Data Courier (Frogger), and 🚐 The Connection Trail. All four are themed around real CPB milestones. If you haven\'t played them yet, consider this your gift. 🎁'
    },
    trivia: {
      question: 'How many arcade games are available in the EPB Arcade?',
      options: ['2', '3', '4', '5'],
      answer: 2,
      explanation: 'The EPB Arcade has <strong>4 games</strong>: GM Connections Rally, CPB Endless Runner, Data Courier, and The Connection Trail — all built around real team milestones.'
    },
    word: 'saves'
  },
  {
    day: 22,
    emoji: '🤖',
    teaser: 'Behind this door: the spring meeting that put AI on the agenda — and challenged the team to think differently.',
    spotlight: {
      title: 'April 2026 Meeting: AI Innovation',
      subtitle: 'The 45-Minute Breakout Challenge',
      body: 'The <strong>April 2026 team meeting</strong> was themed around <strong>AI Innovation</strong> and featured a 45-minute breakout challenge. The team dove into how AI could reshape planning, strategy, and analytics — clearly ahead of the curve. The future arrived early for CPB S&P. ✨'
    },
    trivia: {
      question: 'What was the central theme of the April 2026 CPB team meeting?',
      options: ['Data Strategy', 'AI Innovation', 'Customer Experience', 'Growth Planning'],
      answer: 1,
      explanation: 'The April 2026 meeting centred on <strong>AI Innovation</strong>, including a 45-minute breakout challenge that pushed the team to imagine AI-powered planning.'
    },
    word: 'this'
  },
  {
    day: 23,
    emoji: '🏁',
    teaser: 'Behind this door: the finish line — a connection count that capped off an extraordinary two-year run.',
    spotlight: {
      title: 'Milestone: 667,197 Connections',
      subtitle: 'October 2026',
      body: 'October 2026: <strong>667,197 total connections</strong>. That\'s the number that marks the finish line of one of the most remarkable growth stories in CPB history. From 25,000 in January 2024 to over 667,000 in October 2026 — a 26× increase. This team did that. Every single person behind this door contributed to that number. 🎯'
    },
    trivia: {
      question: 'What was the total connection count reached in October 2026?',
      options: ['500,000', '615,590', '667,197', '700,000'],
      answer: 2,
      explanation: '<strong>667,197 connections</strong> in October 2026 — the culmination of a growth story that started with 25,000 in January 2024.'
    },
    word: 'unforgettable'
  },
  {
    day: 24,
    emoji: '🎄',
    teaser: 'The final door. The last word. The full message. Open it.',
    spotlight: {
      title: '🎄 The Message Is Complete',
      subtitle: 'From Derek & the CPB S&P Leadership Team',
      body: 'You\'ve opened all 24 doors. You\'ve collected every word. And now the message is whole. <br><br>This team went from <strong>25,000 to 667,197 connections</strong>. You built four arcade games, delivered three major team meetings, presented to leadership, and kept finding humour in the chaos. <br><br>Thank you. Genuinely. Have a wonderful holiday. ❤️'
    },
    trivia: {
      question: 'Over how many years did the CPB team grow from 25,000 to 667,000+ connections?',
      options: ['1 year', '2 years', '3 years', '4 years'],
      answer: 1,
      explanation: 'The CPB team achieved this growth over <strong>approximately 2 years</strong> — from January 2024 to October 2026. An incredible feat by an incredible team. 🏆'
    },
    word: 'year!'
  }
];
