export type AiType = 'automation' | 'genai' | 'agentic';

export interface AiTool {
  name: string;
  emoji: string;
  type: AiType;
  what: string;
  means: string;
}

export interface CareerArea {
  id: string;
  label: string;
  emoji: string;
  intro: string;
  tools: AiTool[];
}

export const AI_TYPE_META: Record<AiType, { label: string; emoji: string; color: string; desc: string }> = {
  automation: {
    label: 'AI Automation',
    emoji: '🔧',
    color: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800',
    desc: 'Pattern recognition, sensors and computer vision — AI that detects and classifies',
  },
  genai: {
    label: 'Generative AI',
    emoji: '✨',
    color: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-900/20 dark:text-violet-300 dark:border-violet-800',
    desc: 'LLMs like ChatGPT and Claude that generate text, images, code and plans',
  },
  agentic: {
    label: 'Agentic AI',
    emoji: '🤖',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800',
    desc: 'AI that plans and takes autonomous multi-step actions — with human oversight',
  },
};

export const CAREER_AREAS: CareerArea[] = [
  {
    id: 'trades',
    label: 'Electrical & Trades',
    emoji: '⚡',
    intro: 'Smart buildings, EVs, and AI-generated compliance paperwork are reshaping what electricians do every day.',
    tools: [
      {
        name: 'Smart Building Automation',
        emoji: '🏢',
        type: 'automation',
        what: 'AI systems control heating, lighting, access and security across commercial buildings — learning occupancy patterns and adjusting automatically to cut energy use.',
        means: 'Electricians who can commission and configure smart building systems earn a significant premium over those who work on traditional installs only.',
      },
      {
        name: 'AI Job Documentation',
        emoji: '📄',
        type: 'genai',
        what: 'LLMs like ChatGPT generate job quotes, risk assessments, Electrical Installation Certificates and customer-facing reports from a voice note or a few bullet points taken on site.',
        means: 'Electricians using AI documentation tools cut admin time by hours per week — more jobs, better records, less paperwork at 10pm.',
      },
      {
        name: 'Autonomous Fault Response',
        emoji: '⚙️',
        type: 'agentic',
        what: 'AI agents detect a building fault, diagnose the likely cause using manufacturer databases, order the correct replacement part, and schedule the nearest available engineer — without a human starting the process.',
        means: 'Facilities managers and large contractors are deploying these now. Electricians who understand how to configure and oversee agents will be team leads, not just installers.',
      },
    ],
  },
  {
    id: 'construction',
    label: 'Construction',
    emoji: '🏗️',
    intro: 'AI is designing, surveying and coordinating construction sites — but skilled humans still build and make the calls.',
    tools: [
      {
        name: 'Drone Site Surveys',
        emoji: '🚁',
        type: 'automation',
        what: 'AI-guided drones fly sites and generate accurate 3D maps in minutes — identifying earthwork volumes, progress gaps and safety hazards automatically.',
        means: 'Manual surveying that took days now takes 20 minutes. Drone operators are in demand on every major construction site.',
      },
      {
        name: 'AI Design Generation',
        emoji: '🏛️',
        type: 'genai',
        what: 'LLMs and image-generation AI turn a client\'s text brief ("4-bed house, open plan, sustainable materials") into preliminary floor plans, planning documents, materials lists and cost estimates — in minutes.',
        means: 'Architects and designers use AI to explore 10 options in the time it used to take to sketch one. The human\'s job shifts to judging, refining and presenting.',
      },
      {
        name: 'AI Project Coordination Agents',
        emoji: '📋',
        type: 'agentic',
        what: 'Agents monitor site cameras, compare progress against the schedule, automatically reassign subcontractor slots when delays emerge, update the project timeline, and escalate to the site manager only when human decisions are needed.',
        means: 'Smaller construction firms can now manage complex multi-contractor projects with far less administrative overhead — a huge shift in what project coordinators do all day.',
      },
    ],
  },
  {
    id: 'agriculture',
    label: 'Agriculture',
    emoji: '🌾',
    intro: 'Modern farming is being advised by LLMs, managed by agents, and monitored by AI sensors — but land knowledge and practical skill remain essential.',
    tools: [
      {
        name: 'Precision Spraying Drones',
        emoji: '🛸',
        type: 'automation',
        what: 'AI drones identify individual weeds using computer vision and spray only those plants — using up to 90% less pesticide than blanket spraying across the whole field.',
        means: 'Drone operators and precision agri technicians are among the most sought-after roles on modern farms.',
      },
      {
        name: 'AI Farm Advisory',
        emoji: '🌱',
        type: 'genai',
        what: 'LLMs trained on agronomic datasets answer questions in plain English: "My wheat in field 7 has yellowing on the lower leaves — what\'s causing it and what do I do?" They also draft subsidy applications, environmental reports and supplier negotiations.',
        means: 'Young farmers who use AI advisors make faster, better-informed decisions — and spend less time on paperwork that used to require a consultant.',
      },
      {
        name: 'Autonomous Crop Management',
        emoji: '🤖',
        type: 'agentic',
        what: 'Agents monitor soil sensors, weather forecasts and commodity prices simultaneously. When rain is forecast mid-harvest, the agent reschedules the combine contractor, adjusts the drying schedule, notifies the grain merchant, and updates the record — the farmer reviews the plan, not each individual task.',
        means: 'Farm managers increasingly supervise AI systems rather than doing every coordination task themselves. The role becomes more strategic.',
      },
    ],
  },
  {
    id: 'health',
    label: 'Health & Care',
    emoji: '🏥',
    intro: 'AI is reading scans, writing notes and coordinating referrals. Human empathy, clinical judgement and hands-on care remain irreplaceable.',
    tools: [
      {
        name: 'AI Diagnostic Imaging',
        emoji: '🩻',
        type: 'automation',
        what: 'Computer vision AI reads X-rays, MRI and CT scans, flagging potential cancers, fractures or abnormalities for a clinician to confirm — faster and with fewer missed findings than unaided human review.',
        means: 'Radiographers and clinicians work alongside AI as a "second reader". The human still makes every diagnosis — but with a very capable assistant.',
      },
      {
        name: 'AI Clinical Scribes',
        emoji: '📋',
        type: 'genai',
        what: 'LLMs listen to consultations and generate structured clinical notes, referral letters, discharge summaries and patient-facing explanations automatically — reviewed and approved by the clinician before saving.',
        means: 'NHS trusts trialling AI scribes report saving 2+ hours of admin per clinician per day. More time with patients; less time typing.',
      },
      {
        name: 'Clinical Pathway Agents',
        emoji: '🏥',
        type: 'agentic',
        what: 'Agents read a GP referral, check the patient\'s full history, cross-reference NICE guidelines, flag urgency indicators, draft a care plan, check specialist availability and book the right appointment — presenting the recommendation for a clinician to approve in one click.',
        means: 'Referral coordination that took days of back-and-forth between departments can now happen in minutes. Clinical admin roles are evolving into AI-oversight roles.',
      },
    ],
  },
  {
    id: 'creative',
    label: 'Hair, Beauty & Creative',
    emoji: '💇',
    intro: 'Creative industries use AI to serve clients better — your human skill, instinct and relationship still win the business.',
    tools: [
      {
        name: 'AI Colour & Skin Matching',
        emoji: '🎨',
        type: 'automation',
        what: 'Computer vision apps analyse a client\'s skin tone, eye colour and natural hair to recommend the exact dye formula and technique from thousands of options.',
        means: 'Stylists using AI colour tools give clients more confidence and reduce costly colour corrections.',
      },
      {
        name: 'AI Consultation & Content',
        emoji: '📱',
        type: 'genai',
        what: 'LLMs help stylists draft personalised aftercare plans, social media captions, marketing emails and client consultation scripts. Image AI generates realistic before/after visualisations so clients can see a proposed look before any scissors or dye.',
        means: 'Stylists who use AI for content spend less time on admin and more time with clients — and their social presence grows faster.',
      },
      {
        name: 'Salon Management Agents',
        emoji: '📅',
        type: 'agentic',
        what: 'Agents automatically follow up after appointments, suggest rebooking windows based on each client\'s colour cycle, send personalised product recommendations, flag lapsed clients to re-engage, and manage cancellation waitlists — without the stylist lifting a finger.',
        means: 'Small salon owners using booking agents report significant increases in rebooking rates and reduced no-shows — meaningful income difference.',
      },
    ],
  },
  {
    id: 'sport',
    label: 'Sport & Fitness',
    emoji: '⚽',
    intro: 'Elite sport adopted AI first — video analysis, wearables and LLM coaching tools are now reaching grassroots clubs and PT studios.',
    tools: [
      {
        name: 'Video Performance Analysis',
        emoji: '🎥',
        type: 'automation',
        what: 'AI analyses training and match footage frame-by-frame, automatically tracking player positions, identifying technique flaws and flagging fatigue patterns that predict injury risk.',
        means: 'Apps like Hudl are standard at professional and semi-professional level. Being able to read and act on AI analysis is becoming a coaching baseline.',
      },
      {
        name: 'AI Coaching Reports & Plans',
        emoji: '📝',
        type: 'genai',
        what: 'LLMs analyse match stats, training logs, and coaches\' voice notes to generate personalised player reports, progressive session plans, parent development letters and academy application documents.',
        means: 'Coaches who use AI for reporting free up hours per week for actual coaching — and produce more professional, individualised communications.',
      },
      {
        name: 'Athlete Management Agents',
        emoji: '⌚',
        type: 'agentic',
        what: 'Agents monitor wearable recovery data against individual benchmarks, automatically adjust next week\'s training load for each athlete, send personalised warm-up reminders, and surface only the players who need the coach\'s attention — rather than the coach reviewing every data stream.',
        means: 'Performance coaches at academies and professional clubs are increasingly AI system operators — setting parameters and making final calls, not manually tracking each player.',
      },
    ],
  },
  {
    id: 'digital',
    label: 'Digital & Business',
    emoji: '💻',
    intro: "In digital and business careers you won't just use AI — you'll design, build, manage and decide how it's deployed.",
    tools: [
      {
        name: 'Business Intelligence AI',
        emoji: '📊',
        type: 'automation',
        what: 'ML models surface patterns in sales, customer, and operational data automatically — spotting trends and anomalies that would take analysts weeks to find manually.',
        means: 'Business and data roles increasingly require being able to interpret AI-generated insights and translate them into decisions and actions.',
      },
      {
        name: 'LLM Development Assistants',
        emoji: '🧠',
        type: 'genai',
        what: 'AI coding tools (GitHub Copilot, Claude) generate code from plain English descriptions, explain unfamiliar codebases, write tests and documentation. Business LLMs draft strategies, board papers, investor decks, market analyses and customer proposals in minutes.',
        means: 'Developers who use AI code assistants are 30-40% more productive. Business professionals who can direct LLMs produce higher-quality outputs faster — this is now a baseline expectation.',
      },
      {
        name: 'Autonomous Business Agents',
        emoji: '🤖',
        type: 'agentic',
        what: 'Sales agents monitor CRM pipelines, identify at-risk accounts, draft personalised outreach, and schedule follow-up meetings automatically. Engineering agents monitor production systems, detect anomalies, create support tickets and page on-call engineers — without a human initiating each step.',
        means: 'The most valuable digital professionals in 2030 will be those who architect, deploy and oversee networks of AI agents — not those who do the repetitive tasks agents handle.',
      },
    ],
  },
  {
    id: 'animal',
    label: 'Animal & Nature',
    emoji: '🐾',
    intro: 'Conservation and animal care are increasingly data-driven. AI is helping humans protect wildlife at scale — and do more science with less effort.',
    tools: [
      {
        name: 'AI Health & Behaviour Monitoring',
        emoji: '🐮',
        type: 'automation',
        what: 'Cameras and ear tags track animal behaviour, movement and biometrics 24/7. AI flags unusual patterns — isolation, weight loss, limping — that can signal illness days before visible symptoms appear.',
        means: 'Vets and livestock managers catch illness earlier. Animals recover faster, and farmers lose fewer animals to preventable conditions.',
      },
      {
        name: 'AI Research & Reporting',
        emoji: '📚',
        type: 'genai',
        what: 'LLMs help ecologists draft research papers, conservation grant applications, species monitoring reports and public communications from field notes and observation data — tasks that used to take weeks of writing.',
        means: 'Conservation scientists who use LLMs produce more publications, win more grants, and spend more time in the field doing the science.',
      },
      {
        name: 'Conservation Monitoring Agents',
        emoji: '🌍',
        type: 'agentic',
        what: 'Agents watch camera trap footage 24/7, automatically log species sightings, trigger alerts for detected poaching activity or invasive species, compile standardised reports, and file them with wildlife authorities — without a human reviewing every clip.',
        means: 'Conservation organisations that deploy camera agents can monitor habitats at 10x the scale with the same team. Field ecologists increasingly manage AI monitoring networks rather than manually reviewing footage.',
      },
    ],
  },
];
