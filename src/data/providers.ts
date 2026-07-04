export interface Provider {
  id: string;
  name: string;
  shortName: string;
  emoji: string;
  location: string;
  description: string;
  highlights: string[];
  courseAreas: string[];
  url: string;
  studentCount?: string;
  type: 'college' | 'sixth-form' | 'apprenticeship';
}

export const PROVIDERS: Provider[] = [
  {
    id: 'farnborough-tech',
    name: 'Farnborough College of Technology',
    shortName: 'Farnborough Tech',
    emoji: '🏫',
    location: 'Farnborough, Hampshire',
    description: 'A specialist technical college with outstanding facilities for engineering, construction and trades. Home to industry-standard workshops and a strong employer network.',
    highlights: [
      'Outstanding Ofsted rating',
      'Industry-standard workshops and labs',
      'Strong links to BAE Systems and aerospace employers',
      'T-Level programmes with guaranteed placements',
    ],
    courseAreas: ['Engineering', 'Construction', 'Electrical', 'IT & Digital', 'Business', 'Hair & Beauty'],
    url: 'https://www.farn-ct.ac.uk',
    studentCount: '3,000+ students',
    type: 'college',
  },
  {
    id: 'reading-college',
    name: 'Reading College / Berkshire College',
    shortName: 'Reading College',
    emoji: '📚',
    location: 'Reading & Bracknell, Berkshire',
    description: 'One of the largest further education colleges in the region, offering an enormous range of vocational courses across multiple campuses.',
    highlights: [
      'Huge range of subjects at all levels',
      'Professional salon, kitchen and healthcare facilities',
      'Strong pathways to university and employment',
      'Multiple campuses including Bracknell and Wokingham sites',
    ],
    courseAreas: ['Hair & Beauty', 'Health & Social Care', 'Business', 'Catering', 'Construction', 'Digital'],
    url: 'https://www.reading.ac.uk/college',
    studentCount: '10,000+ students',
    type: 'college',
  },
  {
    id: 'bca',
    name: 'Berkshire College of Agriculture (BCA)',
    shortName: 'BCA',
    emoji: '🌾',
    location: 'Maidenhead, Berkshire',
    description: 'The UK\'s leading land-based college, set on a working farm with real animals, greenhouses, commercial kitchen gardens and wildlife habitats. BCA is part of The Windsor Forest Colleges Group (since August 2022), alongside Langley, Strode\'s and Windsor colleges.',
    highlights: [
      'Set on a 400-acre working farm',
      'Over 100 species of animals on campus',
      'Cutting-edge precision agriculture technology',
      'Partnerships with Waitrose, conservation trusts and vets',
    ],
    courseAreas: ['Agriculture', 'Animal Management', 'Horticulture', 'Countryside Management', 'Equine'],
    url: 'https://www.bca.ac.uk',
    studentCount: '1,500+ students',
    type: 'college',
  },
  {
    id: 'bohunt-bw6',
    name: 'Bohunt Wokingham Sixth Form (BW6)',
    shortName: 'BW6',
    emoji: '🎓',
    location: 'Wokingham, Berkshire',
    description: 'Bohunt\'s own sixth form, offering a mix of A-levels, BTECs and T-Levels. A smaller community where students are well-known to their teachers.',
    highlights: [
      'Small, supportive sixth form community',
      'T-Level and BTEC options alongside A-levels',
      'Strong pastoral support and wellbeing focus',
      'Links to local employers for work experience',
    ],
    courseAreas: ['Business', 'Health & Social Care', 'Digital', 'Sport', 'Creative Media'],
    url: 'https://www.bohuntwokingham.com/sixth-form',
    studentCount: '300+ sixth formers',
    type: 'sixth-form',
  },
  {
    id: 'apprenticeship',
    name: 'Apprenticeship Schemes',
    shortName: 'Apprenticeships',
    emoji: '⭐',
    location: 'UK-wide & locally',
    description: 'Apprenticeships let you earn a salary, gain a nationally recognised qualification and get real work experience — all at the same time. No student debt, ever.',
    highlights: [
      'Earn from day 1 — minimum £8.00/hr (from April 2026), often much more',
      'Employer and government pay 100% of training costs',
      'Available from Level 2 (GCSE equivalent) to Level 7 (Masters)',
      'Over 1,500 job roles available as apprenticeships',
    ],
    courseAreas: ['Electrical', 'Plumbing', 'Engineering', 'Digital', 'Business', 'Healthcare', 'Law', 'Finance'],
    url: 'https://www.findapprenticeship.service.gov.uk',
    type: 'apprenticeship',
  },
];
