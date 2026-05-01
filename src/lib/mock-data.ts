export type SkillCategory = 'technical' | 'domestic' | 'arts' | 'education' | 'health';

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface Hero {
  id: string;
  name: string;
  avatar: string;
  skillsOffered: Skill[];
  skillsWanted: Skill[];
  trustScore: number;
  vouches: number;
  lat: number;
  lng: number;
  bio: string;
  neighborhood: string;
  joinedDate: string;
  completedBarters: number;
}

export const CATEGORY_CONFIG: Record<SkillCategory, { label: string; color: string; bgColor: string; icon: string }> = {
  technical: { label: 'Technical', color: '#4F46E5', bgColor: '#EEF2FF', icon: 'Wrench' },
  domestic: { label: 'Domestic', color: '#E2725B', bgColor: '#FFF1EE', icon: 'UtensilsCrossed' },
  arts: { label: 'Arts', color: '#9333EA', bgColor: '#FAF5FF', icon: 'Palette' },
  education: { label: 'Education', color: '#0891B2', bgColor: '#ECFEFF', icon: 'BookOpen' },
  health: { label: 'Health', color: '#16A34A', bgColor: '#F0FDF4', icon: 'Heart' },
};

export const heroes: Hero[] = [
  {
    id: '1',
    name: 'Kwame Asante',
    avatar: 'KA',
    skillsOffered: [
      { name: 'Laptop Repair', category: 'technical' },
      { name: 'Phone Troubleshooting', category: 'technical' },
    ],
    skillsWanted: [
      { name: 'Graphic Design', category: 'arts' },
      { name: 'Twi Tutoring', category: 'education' },
    ],
    trustScore: 87,
    vouches: 14,
    lat: 5.5560,
    lng: -0.1969,
    bio: 'Tech enthusiast from Osu. I fix gadgets and teach basic coding. Looking to learn creative skills!',
    neighborhood: 'Osu, Accra',
    joinedDate: '2024-03-15',
    completedBarters: 23,
  },
  {
    id: '2',
    name: 'Ama Mensah',
    avatar: 'AM',
    skillsOffered: [
      { name: 'Kente Weaving', category: 'arts' },
      { name: 'Bead Making', category: 'arts' },
    ],
    skillsWanted: [
      { name: 'Website Design', category: 'technical' },
      { name: 'English Tutoring', category: 'education' },
    ],
    trustScore: 94,
    vouches: 22,
    lat: 5.5610,
    lng: -0.1870,
    bio: 'Master Kente weaver carrying on my grandmother\'s tradition. Every pattern tells a story of our people.',
    neighborhood: 'Labadi, Accra',
    joinedDate: '2024-01-08',
    completedBarters: 31,
  },
  {
    id: '3',
    name: 'Kofi Boateng',
    avatar: 'KB',
    skillsOffered: [
      { name: 'Fufu Pounding', category: 'domestic' },
      { name: 'Banku Making', category: 'domestic' },
      { name: 'Jollof Rice', category: 'domestic' },
    ],
    skillsWanted: [
      { name: 'Photography', category: 'arts' },
      { name: 'Fitness Training', category: 'health' },
    ],
    trustScore: 91,
    vouches: 19,
    lat: 5.5480,
    lng: -0.2050,
    bio: 'Kitchen is my kingdom! I cook for events and family gatherings. My jollof is legendary in this area.',
    neighborhood: 'Nungua, Accra',
    joinedDate: '2024-02-20',
    completedBarters: 27,
  },
  {
    id: '4',
    name: 'Abena Darko',
    avatar: 'AD',
    skillsOffered: [
      { name: 'Twi Tutoring', category: 'education' },
      { name: 'Ga Language', category: 'education' },
    ],
    skillsWanted: [
      { name: 'Guitar Lessons', category: 'arts' },
      { name: 'Yoga Instruction', category: 'health' },
    ],
    trustScore: 78,
    vouches: 11,
    lat: 5.5700,
    lng: -0.1920,
    bio: 'Language teacher by day, culture keeper always. I help expats and diaspora connect with local languages.',
    neighborhood: 'Cantonments, Accra',
    joinedDate: '2024-05-10',
    completedBarters: 15,
  },
  {
    id: '5',
    name: 'Yaw Adom',
    avatar: 'YA',
    skillsOffered: [
      { name: 'Solar Panel Installation', category: 'technical' },
      { name: 'Electrical Wiring', category: 'technical' },
    ],
    skillsWanted: [
      { name: 'Piano Lessons', category: 'arts' },
      { name: 'Organic Farming', category: 'domestic' },
    ],
    trustScore: 96,
    vouches: 28,
    lat: 5.5350,
    lng: -0.2150,
    bio: 'Bringing light to communities, one solar panel at a time. Licensed electrician with 8 years experience.',
    neighborhood: 'Teshie, Accra',
    joinedDate: '2023-11-05',
    completedBarters: 42,
  },
  {
    id: '6',
    name: 'Esi Poku',
    avatar: 'EP',
    skillsOffered: [
      { name: 'Herbal Medicine', category: 'health' },
      { name: 'Massage Therapy', category: 'health' },
    ],
    skillsWanted: [
      { name: 'Web Development', category: 'technical' },
      { name: 'Graphic Design', category: 'arts' },
    ],
    trustScore: 82,
    vouches: 16,
    lat: 5.5600,
    lng: -0.2100,
    bio: 'Traditional healer certified in modern massage therapy. Bridging ancient wisdom with contemporary wellness.',
    neighborhood: 'Osu, Accra',
    joinedDate: '2024-04-22',
    completedBarters: 18,
  },
  {
    id: '7',
    name: 'Nana Akufo',
    avatar: 'NA',
    skillsOffered: [
      { name: 'Drumming Lessons', category: 'arts' },
      { name: 'Dance Choreography', category: 'arts' },
    ],
    skillsWanted: [
      { name: 'Video Editing', category: 'technical' },
      { name: 'Catering', category: 'domestic' },
    ],
    trustScore: 89,
    vouches: 20,
    lat: 5.5530,
    lng: -0.1780,
    bio: 'Preserving our rhythms! From fontomfrom to kpanlogo, I teach the heartbeat of Ghanaian music.',
    neighborhood: 'La, Accra',
    joinedDate: '2024-01-30',
    completedBarters: 26,
  },
  {
    id: '8',
    name: 'Adjoa Nyame',
    avatar: 'AN',
    skillsOffered: [
      { name: 'Batik & Tie-Dye', category: 'arts' },
      { name: 'Sewing', category: 'domestic' },
    ],
    skillsWanted: [
      { name: 'Math Tutoring', category: 'education' },
      { name: 'Fitness Training', category: 'health' },
    ],
    trustScore: 73,
    vouches: 9,
    lat: 5.5660,
    lng: -0.2020,
    bio: 'Textile artist specializing in traditional batik patterns. My fabrics tell stories of Ghanaian heritage.',
    neighborhood: 'Osaw, Accra',
    joinedDate: '2024-06-12',
    completedBarters: 12,
  },
  {
    id: '9',
    name: 'Ekow Smith',
    avatar: 'ES',
    skillsOffered: [
      { name: 'Plumbing', category: 'technical' },
      { name: 'Carpentry', category: 'technical' },
    ],
    skillsWanted: [
      { name: 'French Lessons', category: 'education' },
      { name: 'Cooking Classes', category: 'domestic' },
    ],
    trustScore: 85,
    vouches: 15,
    lat: 5.5430,
    lng: -0.1930,
    bio: 'Your neighborhood fixer! From leaky pipes to custom furniture, I build and repair with care.',
    neighborhood: 'Kaneshie, Accra',
    joinedDate: '2024-03-01',
    completedBarters: 20,
  },
  {
    id: '10',
    name: 'Akosua Frimpong',
    avatar: 'AF',
    skillsOffered: [
      { name: 'Childcare', category: 'domestic' },
      { name: 'Meal Prep', category: 'domestic' },
    ],
    skillsWanted: [
      { name: 'Photography', category: 'arts' },
      { name: 'Computer Basics', category: 'technical' },
    ],
    trustScore: 92,
    vouches: 24,
    lat: 5.5575,
    lng: -0.1840,
    bio: 'Nurturing heart with 10+ years of childcare experience. Every child deserves warmth and learning.',
    neighborhood: 'Labone, Accra',
    joinedDate: '2023-12-15',
    completedBarters: 35,
  },
  {
    id: '11',
    name: 'Kwadwo Amponsah',
    avatar: 'KW',
    skillsOffered: [
      { name: 'Python Programming', category: 'technical' },
      { name: 'Data Analysis', category: 'technical' },
    ],
    skillsWanted: [
      { name: 'Swimming Lessons', category: 'health' },
      { name: 'Guitar Lessons', category: 'arts' },
    ],
    trustScore: 80,
    vouches: 12,
    lat: 5.5630,
    lng: -0.1970,
    bio: 'Data scientist by profession, teacher by passion. I help small businesses understand their numbers.',
    neighborhood: 'Airport Residential, Accra',
    joinedDate: '2024-04-05',
    completedBarters: 16,
  },
  {
    id: '12',
    name: 'Efua Osei',
    avatar: 'EO',
    skillsOffered: [
      { name: 'Yoga Instruction', category: 'health' },
      { name: 'Meditation Guidance', category: 'health' },
    ],
    skillsWanted: [
      { name: 'Painting', category: 'arts' },
      { name: 'Baking', category: 'domestic' },
    ],
    trustScore: 88,
    vouches: 18,
    lat: 5.5520,
    lng: -0.2090,
    bio: 'Certified yoga instructor bringing inner peace to the community. Mindfulness is the greatest wealth.',
    neighborhood: 'Osu, Accra',
    joinedDate: '2024-02-14',
    completedBarters: 22,
  },
];

export const MAP_CENTER: [number, number] = [5.5560, -0.1969];
export const MAP_ZOOM = 14;
