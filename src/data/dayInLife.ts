import type { Category } from './quiz';

export interface TimelineEntry {
  time: string;
  emoji: string;
  title: string;
  detail: string;
  fact?: string;
}

export interface Career {
  id: string;
  name: string;
  emoji: string;
  category: Category;
  tagline: string;
  salary: string;
  timeline: TimelineEntry[];
  relatedCourses: string[];
}

export const CAREERS: Career[] = [
  {
    id: 'electrician',
    name: 'Electrician',
    emoji: '⚡',
    category: 'trades',
    tagline: 'Power the world around you',
    salary: '£28–55k',
    timeline: [
      { time: '07:00', emoji: '🚐', title: 'Into the van', detail: 'Load up your tools and drive to the first job — a new-build house in Bracknell.' },
      { time: '08:00', emoji: '🏠', title: 'First fix', detail: 'Run cable through walls and ceiling voids before plastering. Teamwork with the plasterer to stay on schedule.' },
      { time: '10:00', emoji: '☕', title: 'Tea break', detail: 'Builders\' tea and a quick catch-up with the site manager about tomorrow\'s schedule.', fact: 'UK construction workers drink an estimated 42 million cups of tea per day!' },
      { time: '10:30', emoji: '📐', title: 'Check the drawings', detail: 'Review the electrical layout drawings to plan the afternoon\'s consumer unit installation.' },
      { time: '12:00', emoji: '🥪', title: 'Lunch', detail: 'Quick sandwich on site. Voice-memo the details of the morning\'s work — the AI job management tool will draft the quote and certificate while you eat.', fact: 'AI tools like Copilot and sector-specific LLMs can generate electrical quotes, risk assessments and compliance docs from voice notes in under a minute.' },
      { time: '13:00', emoji: '🔌', title: 'Second fix', detail: 'Fit sockets, switches and the consumer unit. This is where it starts to look real!', fact: 'A typical 3-bed house has around 40 sockets and switches.' },
      { time: '15:30', emoji: '🔬', title: 'Testing & certification', detail: 'Test every circuit with a multifunction tester. The AI assistant pre-fills the Electrical Installation Certificate from the test data — you review and sign off.', fact: 'An agentic AI can detect a testing anomaly, cross-reference the wiring diagram, and flag the exact circuit to re-check — before you even notice.' },
      { time: '17:00', emoji: '🏁', title: 'Wrap up', detail: 'Clean up, load the van and head home. Message received: solar panel install booked for next week!' },
    ],
    relatedCourses: ['electrical-installation', 'electrical-apprenticeship'],
  },
  {
    id: 'carpenter',
    name: 'Carpenter',
    emoji: '🪚',
    category: 'trades',
    tagline: 'Build beautiful things that last',
    salary: '£24–45k',
    timeline: [
      { time: '07:30', emoji: '🚗', title: 'Drive to site', detail: 'You\'re working on a kitchen refurbishment in Wokingham today.' },
      { time: '08:00', emoji: '📏', title: 'Measure twice', detail: 'Take precise measurements before cutting anything. The carpenter\'s golden rule.', fact: 'Measure twice, cut once — a bad cut can waste £50+ of timber.' },
      { time: '09:00', emoji: '🪵', title: 'Cut and fit', detail: 'Cutting timber and fitting units to the wall. The satisfying sound of a tight-fitting joint.' },
      { time: '11:00', emoji: '🚪', title: 'Hang the doors', detail: 'Hang kitchen cabinet doors and adjust hinges so everything lines up perfectly.' },
      { time: '12:30', emoji: '🥙', title: 'Lunch break', detail: 'Eat outside on a nice day. Browse Instagram to find inspiration for your next bespoke furniture project.' },
      { time: '13:30', emoji: '🏗️', title: 'Workshop time', detail: 'Back at your workshop making a bespoke floating shelf for another client.' },
      { time: '16:00', emoji: '✅', title: 'Snag list', detail: 'Walk through the finished kitchen with the homeowner. They love it!', fact: 'Self-employed carpenters can earn over £500 per day on bespoke work.' },
    ],
    relatedCourses: ['carpentry-joinery'],
  },
  {
    id: 'farmer',
    name: 'Farmer / Land Manager',
    emoji: '🌾',
    category: 'agriculture',
    tagline: 'Feed the nation, care for the land',
    salary: '£20–40k',
    timeline: [
      { time: '05:30', emoji: '🌅', title: 'Early start', detail: 'Livestock farming waits for no one. Check the cows before breakfast.', fact: 'The average dairy cow produces 28 litres of milk per day — that\'s 224 cups of tea!' },
      { time: '06:30', emoji: '🐄', title: 'Morning milking', detail: 'Connect the automated milking system and monitor for any animals showing health issues.' },
      { time: '08:00', emoji: '🚜', title: 'Tractor time', detail: 'Today you\'re spreading fertiliser across the wheat fields using GPS-guided spreading.' },
      { time: '10:30', emoji: '💻', title: 'Precision farming', detail: 'Review the AI dashboard: soil sensors flagged low nitrogen in field 7. Ask the LLM farm advisor what it means and whether to treat now or wait — it factors in this week\'s weather forecast automatically.', fact: 'LLMs trained on agronomic data can answer "what\'s causing yellowing in my winter wheat?" more accurately than most non-specialist advisors.' },
      { time: '12:30', emoji: '🥗', title: 'Lunch', detail: 'Home for lunch — one of the perks of living on the farm.' },
      { time: '13:30', emoji: '🌦️', title: 'Weather check', detail: 'Rain forecast for the weekend — need to bring the harvest schedule forward.', fact: 'Modern farmers use AI and satellite data to predict crop yields months in advance.' },
      { time: '16:00', emoji: '🐑', title: 'Evening rounds', detail: 'Check the sheep in the far field and check the water troughs.' },
      { time: '18:00', emoji: '📋', title: 'Admin', detail: 'Review what the AI agent logged during the day — field activities, feed usage, animal observations. Sign off the compliance record it drafted automatically.', fact: 'Agentic AI can file subsidy applications, environmental compliance reports and supplier orders based on the day\'s farm data — freeing farmers from hours of paperwork.' },
    ],
    relatedCourses: ['agriculture', 'horticulture'],
  },
  {
    id: 'beautician',
    name: 'Hair & Beauty Therapist',
    emoji: '💇',
    category: 'creative',
    tagline: 'Help people look and feel amazing',
    salary: '£18–40k',
    timeline: [
      { time: '08:30', emoji: '🔑', title: 'Open up', detail: 'Unlock the salon, set up your workstation and review today\'s appointment book.' },
      { time: '09:00', emoji: '✂️', title: 'First client', detail: 'A regular in for their monthly cut and colour. Catch up on their holiday while mixing the toner.' },
      { time: '11:00', emoji: '🎨', title: 'Balayage', detail: 'An Instagram-worthy balayage — your most-requested technique. Takes 2+ hours to perfect.', fact: 'Balayage is a French word meaning "to sweep" — it\'s all about hand-painted highlights.' },
      { time: '13:00', emoji: '☕', title: 'Lunch break', detail: 'Quick lunch, then check your own social media — new photos of today\'s colour work have already got likes.' },
      { time: '14:00', emoji: '💅', title: 'Nail appointment', detail: 'Gel nails for a hen party client — she wants something dramatic for the weekend.' },
      { time: '16:00', emoji: '🧖', title: 'Facial', detail: 'A luxury facial treatment using the new hyaluronic acid serum. The client falls asleep (good sign!)', fact: 'The UK beauty industry contributed over £30 billion to the economy in 2024 — and it\'s still growing.' },
      { time: '17:30', emoji: '🧹', title: 'Close up', detail: 'Clean workstation, sterilise tools. The salon management agent already sent the bridal client a personalised quote and availability — you just need to confirm it.', fact: 'AI salon agents can handle rebooking reminders, aftercare follow-ups, lapsed client outreach and waitlist management automatically — often doubling rebooking rates.' },
    ],
    relatedCourses: ['hair-beauty', 'beauty-therapy'],
  },
  {
    id: 'care-worker',
    name: 'Healthcare / Support Worker',
    emoji: '❤️',
    category: 'care',
    tagline: 'Make a real difference every day',
    salary: '£22–45k',
    timeline: [
      { time: '07:00', emoji: '🚌', title: 'Handover', detail: 'Get the overnight update from the night team. Three residents had difficult nights — check in with them first.' },
      { time: '07:30', emoji: '🩺', title: 'Morning rounds', detail: 'Help residents with personal care, medication and getting ready for the day.', fact: 'The NHS employs around 1.8 million people in England, making it one of the world\'s largest single employers.' },
      { time: '09:30', emoji: '🎯', title: 'Activities session', detail: 'Lead the morning activities session — chair exercises and quiz. Residents love it.' },
      { time: '12:00', emoji: '🍽️', title: 'Lunchtime', detail: 'Assist residents with lunch and check dietary requirements. Today\'s menu: roast chicken.' },
      { time: '13:30', emoji: '📝', title: 'Care plans', detail: 'Dictate your morning observations — the AI clinical scribe drafts the care plan updates and flags any changes that need a senior nurse\'s attention.', fact: 'NHS AI scribe trials save clinicians up to 1 hour of admin per day — and T-Level Health students complete 750+ hours of real placement.' },
      { time: '15:00', emoji: '👨‍👩‍👧', title: 'Family visit', detail: 'Support a family visit and update a resident\'s family on their progress.' },
      { time: '16:30', emoji: '🌙', title: 'Evening handover', detail: 'Brief the incoming team and hand over notes. Another day making a real difference.' },
    ],
    relatedCourses: ['health-social-care', 'childcare'],
  },
  {
    id: 'mechanic',
    name: 'Vehicle Technician',
    emoji: '🚗',
    category: 'trades',
    tagline: 'Fix it, tune it, electrify it',
    salary: '£22–42k',
    timeline: [
      { time: '08:00', emoji: '📋', title: 'Job cards', detail: 'Review today\'s bookings: MOT, service, brake pads, and an EV battery diagnostic.' },
      { time: '08:30', emoji: '🔬', title: 'Diagnostics', detail: 'Connect the diagnostic tool to a Tesla Model 3. The AI agent reads the OBD data, cross-references known faults in the manufacturer database, and drafts a repair estimate — you verify and authorise.', fact: 'AI diagnostic agents can identify the likely fault, check parts availability, and generate a customer-facing estimate in under 60 seconds. EV techs earn 20–30% more than non-qualified mechanics.' },
      { time: '10:00', emoji: '🛞', title: 'Brake job', detail: 'Front brake pads and discs on a VW Golf. 45-minute job done properly.' },
      { time: '12:00', emoji: '🥪', title: 'Lunch', detail: 'Eat in the rest room. Watch a YouTube video on the new hybrid battery repair technique.' },
      { time: '13:00', emoji: '🔩', title: 'Full service', detail: 'Full service on a BMW — oil change, filters, plugs and a full fluid check.' },
      { time: '15:30', emoji: '✅', title: 'MOT test', detail: 'Run a car through the MOT bay. It passes — happy customer called with the good news.' },
      { time: '17:00', emoji: '🏠', title: 'End of day', detail: 'Clean the bay, update job cards and log tomorrow\'s appointments. Notice for EV course arrived in email.' },
    ],
    relatedCourses: ['motor-vehicle'],
  },
  {
    id: 'sports-coach',
    name: 'Sports Coach',
    emoji: '⚽',
    category: 'sport',
    tagline: 'Inspire the next generation of athletes',
    salary: '£20–38k',
    timeline: [
      { time: '07:00', emoji: '🏃', title: 'Morning training', detail: 'Your own training session before work — practice what you preach!' },
      { time: '09:00', emoji: '🏫', title: 'School session', detail: 'Running PE and football coaching at a local primary school. 60 excited Year 4s!', fact: 'UK schools receive a dedicated PE and Sport Premium grant to fund specialist coaching — creating growing demand for qualified coaches.' },
      { time: '11:00', emoji: '📊', title: 'Performance analysis', detail: 'The AI video tool has already tagged key moments and flagged that the striker\'s weak-side shots drop short after 60 minutes — a fatigue pattern. You design a drill to address it.', fact: 'LLMs can turn your coaching observations and match stats into personalised player development reports and parent letters in minutes.' },
      { time: '12:30', emoji: '🥗', title: 'Nutrition & lunch', detail: 'Lunch while reviewing sports science notes — upcoming coaching badge test.' },
      { time: '14:00', emoji: '🏟️', title: 'Afternoon training', detail: 'Lead the U16 football session — tactical drills based on this week\'s analysis.' },
      { time: '16:30', emoji: '👨‍👩‍👦', title: 'Parent meeting', detail: 'Chat to a parent about their child\'s development. Encourage, build confidence.', fact: 'Sport coaching is rapidly professionalising in the UK — paid coaching has risen by 40% since 2022 as more clubs hire qualified staff.' },
      { time: '18:00', emoji: '📝', title: 'Session plans', detail: 'Write next week\'s session plans and CPD log. UEFA B badge assessment booked for next month.' },
    ],
    relatedCourses: ['sports-coaching', 'sport-fitness'],
  },
  {
    id: 'digital-developer',
    name: 'Tech / Digital Professional',
    emoji: '💻',
    category: 'digital',
    tagline: 'Build the digital world',
    salary: '£28–60k+',
    timeline: [
      { time: '09:00', emoji: '☕', title: 'Morning stand-up', detail: 'Quick 15-minute video call with the team — what\'s everyone working on today?' },
      { time: '09:15', emoji: '💻', title: 'Code time', detail: 'Building a new dashboard feature. You describe what you need to the AI coding assistant — it generates the boilerplate. You focus on architecture, edge cases and the bits that actually matter.', fact: 'The UK faces a significant digital skills shortage — research estimates hundreds of thousands of unfilled tech roles. Developers using AI coding assistants like Copilot or Claude report 30–40% productivity gains.' },
      { time: '11:30', emoji: '🔐', title: 'Security review', detail: 'Code review with a colleague — checking for security vulnerabilities before the release.' },
      { time: '12:30', emoji: '🍱', title: 'Lunch', detail: 'Remote work perk: make your own lunch. Continue listening to a tech podcast.' },
      { time: '13:30', emoji: '🎨', title: 'UX session', detail: 'Video call with the designer and product manager to review new app wireframes.' },
      { time: '15:00', emoji: '🐛', title: 'Bug hunt', detail: 'Mysterious bug reported by a user. Paste the stack trace into Claude — it explains the likely cause, suggests three test cases to narrow it down, and drafts a fix. The "aha!" moment takes 15 minutes instead of 2 hours.', fact: 'LLMs can explain unfamiliar codebases, suggest the most likely bug cause from an error trace, and write regression tests — skills that took years to develop are now assistant-augmented.' },
      { time: '17:00', emoji: '🚀', title: 'Deploy!', detail: 'New feature deployed to production. Check the monitoring dashboards — everything looks green!', fact: 'Median salary for a software developer in the UK is £52k (2025).' },
    ],
    relatedCourses: ['digital-it', 'business-btec'],
  },
];
