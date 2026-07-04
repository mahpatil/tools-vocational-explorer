export interface Myth {
  id: string;
  myth: string;
  truth: string;
  source: string;
  emoji: string;
}

export const MYTHS: Myth[] = [
  {
    id: 'myth-1',
    myth: 'Apprenticeships are only for people who can\'t do A-levels',
    truth: 'Many apprenticeships are at Degree level (Level 6 & 7) — you can even become a doctor, lawyer or engineer through an apprenticeship. Level 3+ apprenticeships now make up the majority of all starts.',
    source: 'Institute for Apprenticeships & Technical Education, 2024',
    emoji: '🎓',
  },
  {
    id: 'myth-2',
    myth: 'Vocational courses lead to dead-end jobs',
    truth: 'Qualified plumbers, electricians and engineers regularly earn £35–60k+. Skilled trades are among the most recession-proof careers in the UK — people always need working boilers!',
    source: 'ONS Labour Market Statistics, 2024',
    emoji: '💰',
  },
  {
    id: 'myth-3',
    myth: 'You can\'t go to university after a T-Level',
    truth: 'T-Levels are officially equivalent to 3 A-levels and carry full UCAS tariff points. Over 150 universities and colleges now accept T-Levels — always check the specific course requirements.',
    source: 'UCAS, 2024',
    emoji: '🏛️',
  },
  {
    id: 'myth-4',
    myth: 'Apprentices barely earn anything',
    truth: 'The minimum is £8.00/hr (from April 2026) — but many employers pay much more. An electrical apprentice at a good employer might earn £14–18k in year 1, rising rapidly as skills grow.',
    source: 'National Apprenticeship Service / GOV.UK, 2026',
    emoji: '💷',
  },
  {
    id: 'myth-5',
    myth: 'Trades jobs are being replaced by robots',
    truth: 'AI can\'t rewire your house, plant your crops or style your hair! Skilled trades requiring physical dexterity and problem-solving are among the hardest jobs to automate. Demand is growing.',
    source: 'McKinsey Future of Work Report, 2024',
    emoji: '🤖',
  },
  {
    id: 'myth-6',
    myth: 'Agriculture is an old-fashioned, low-tech sector',
    truth: 'Modern farming uses GPS-guided tractors, drones, AI soil sensors and robotic milking systems. Agricultural tech (AgTech) is one of the fastest-growing sectors in the UK.',
    source: 'AHDB Agriculture Report, 2024',
    emoji: '🚁',
  },
  {
    id: 'myth-7',
    myth: 'Beauty is just about doing hair and nails',
    truth: 'The beauty industry includes medical aesthetics (laser, injectables, dermaplaning), prosthetics for theatre and film, and clinical skincare — medical-grade careers earning £40k+. The UK beauty industry contributed over £30 billion to the economy in 2024.',
    source: 'British Beauty Council Value of Beauty, 2025',
    emoji: '✨',
  },
  {
    id: 'myth-8',
    myth: 'You\'ll be stuck in one job with a vocational qualification',
    truth: 'Vocational qualifications are stepping stones. A Level 2 leads to Level 3, which leads to an apprenticeship, degree or management. Many CEOs started as apprentices — including the former CEO of McDonald\'s UK.',
    source: 'Chartered Institute of Personnel & Development, 2024',
    emoji: '🚀',
  },
  {
    id: 'myth-9',
    myth: 'College is only for academic students',
    truth: 'Nearly half of all students in further education are on vocational programmes — you\'ll be in the majority. FE colleges have strong employment and progression outcomes, with most students moving into work or further study.',
    source: 'Association of Colleges, 2024',
    emoji: '📊',
  },
  {
    id: 'myth-10',
    myth: 'An apprenticeship means you miss out on the "student experience"',
    truth: 'Many apprentices find they have the best of both worlds — earning money AND learning a qualification, with time to socialise with colleagues and college classmates.',
    source: 'National Apprenticeship Service Learner Survey, 2024',
    emoji: '🎉',
  },
  {
    id: 'myth-11',
    myth: 'AI is only relevant if you work in tech',
    truth: 'AI is already being used on farms, building sites, salons, hospitals and sports pitches. Every sector uses AI tools — the question is whether you\'ll know how to work with them.',
    source: 'World Economic Forum Future of Jobs Report, 2025',
    emoji: '🤖',
  },
  {
    id: 'myth-12',
    myth: 'AI will take everyone\'s jobs',
    truth: 'Every major wave of technology — the printing press, electricity, the internet — created more jobs than it replaced. AI is creating roles like prompt engineer, AI trainer and automation manager while changing existing ones. The biggest risk is not learning to work with it.',
    source: 'McKinsey Global Institute, 2025',
    emoji: '📈',
  },
  {
    id: 'myth-13',
    myth: 'You need to be a programmer to use AI at work',
    truth: 'Electricians configure AI building management systems. Farmers use AI soil sensor apps. Nurses use AI diagnostic dashboards. Most AI tools are built for non-programmers — you just need to be willing to learn new tools as they arrive.',
    source: 'IBM Institute for Business Value, 2024',
    emoji: '💡',
  },
  {
    id: 'myth-14',
    myth: 'AI will make my practical skills worthless',
    truth: 'AI is best at pattern recognition and repetitive digital tasks. Rewiring a house, styling hair, caring for a patient or diagnosing a mechanical fault require physical dexterity, human judgement and trust — all harder than ever to automate.',
    source: 'OECD Skills Outlook, 2024',
    emoji: '🛠️',
  },
  {
    id: 'myth-15',
    myth: 'ChatGPT and AI tools are just for writing essays or cheating at homework',
    truth: 'LLMs are being used to draft legal documents, generate architectural designs, write clinical referral letters, create marketing strategies, debug software, and advise farmers on crop disease. The question isn\'t whether AI writes your essay — it\'s whether you can direct AI to do genuinely useful work.',
    source: 'McKinsey State of AI Report, 2025',
    emoji: '💬',
  },
  {
    id: 'myth-16',
    myth: 'Agentic AI will run businesses autonomously — humans won\'t be needed',
    truth: 'AI agents still require humans to set goals, define boundaries, verify outputs and handle exceptions. The most in-demand workers are those who can oversee, configure and collaborate with agents — not those who avoid them. Oversight is itself a high-value skill.',
    source: 'Stanford AI Index, 2025',
    emoji: '🎛️',
  },
];
