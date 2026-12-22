export const CONTACT = {
  email: 'info@tusmaalinstitute.org',
  phone: '+252 617 090076',
  phoneTel: 'tel:+252617090076',
};

export const SERVICES = [
  {
    slug: 'healthcare-consultancy',
    path: '/services/healthcare-consultancy',
    label: 'Healthcare Consultancy',
    shortLabel: 'Healthcare Consultancy',
    featured: true,
    summary: 'Hospital management, patient safety, quality improvement, and healthcare growth support.',
    items: [
      'Hospital Management',
      'Patient Safety',
      'Patient Care & Experience',
      'Customer Acquisition & Retention',
      'Healthcare Marketing',
      'Quality Improvement',
    ],
    video: '/videos/ceo-hospital-management.mp4',
  },
  {
    slug: 'learning',
    path: '/services/learning',
    label: 'TUSMAAL Learning',
    shortLabel: 'Learning',
    summary: 'Professional training, short courses, leadership development, and career growth.',
    items: [
      'Professional Training',
      'Short Courses & Certifications',
      'Leadership & Management',
      'Career Development',
    ],
  },
  {
    slug: 'talk-relief',
    path: '/services/talk-relief',
    label: 'TUSMAAL Talk Relief™',
    shortLabel: 'Talk Relief™',
    summary: 'Supportive listening, workplace well-being, emotional intelligence, and personal development.',
    items: [
      'Supportive Listening',
      'Workplace Well-being',
      'Emotional Intelligence',
      'Personal Development',
    ],
  },
  {
    slug: 'events',
    path: '/services/events',
    label: 'TUSMAAL Events',
    shortLabel: 'Events',
    summary: 'Conferences, workshops, professional forums, recognition, and networking.',
    items: [
      'Conferences',
      'Workshops & Seminars',
      'Professional Forums',
      'Recognition & Networking',
    ],
  },
];

const BASE = '/ResourcesPhotos';

const asset = name => `${BASE}/${encodeURIComponent(name)}`;

export const BRAND = {
  logo: asset('tusmaal.png'),
  logoOnDark: asset('tusmaal-ondark.png'),
  logoOnLight: asset('tusmaal.png'),
  logoIcon: asset('tusmaal-icon.png'),
  logoIconOnDark: asset('tusmaal-icon-ondark.png'),
  favicon: asset('tusmaal-favicon-32.png'),

  /** Brand positioning — who we are in the market */
  positioning: "Somalia's Leading E-Learning Platform",

  /** Brand slogan — what people remember */
  slogan: 'Halka Aqoontu Xirfad Ku Noqoto',

  /** Brand promise — what learners receive */
  promise:
    'Empowering the next generation with practical digital skills, expert-led learning, and recognized certifications.',

  /** Homepage hero */
  heroHeading: 'Building People. Strengthening Institutions. Creating Impact.',
  heroHeadingLines: ['Building People.', 'Strengthening Institutions.'],
  heroHeadingAccent: 'Creating Impact.',
  heroDesc:
    'Professional learning, healthcare consultancy, personal support and events: four connected services for individuals and institutions.',
  footerDesc:
    'TUSMAAL Institute builds people, strengthens institutions and creates impact through professional learning, healthcare consultancy, personal support and events.',

  ctaTitle: 'Build Future-Ready Skills with Tusmaal',
  ctaDesc:
    "Join Somalia's leading e-learning platform and learn from expert instructors through flexible online courses. Earn recognized certificates and gain practical skills that prepare you for the digital economy.",

  about: {
    heroTitle: 'Who We Are',
    intro:
      'TUSMAAL Institute is a professional learning, healthcare consultancy, personal support and events institution committed to building individual capabilities, strengthening organizations and creating sustainable impact. The Institute focuses on four strategic service areas that connect professional education, healthcare performance improvement, personal wellbeing and professional engagement.',
    vision:
      'To become a leading professional development and healthcare consultancy institution in Somalia and the wider region.',
    mission:
      'To empower people and strengthen institutions through practical learning, specialized healthcare consultancy, personal support and impactful professional events.',
    solutions: [
      { icon: 'users', title: 'Customer Follow-Up System' },
      { icon: 'heart', title: 'Patient Playbook' },
      { icon: 'files', title: 'AI Office System' },
      { icon: 'message', title: 'Talk Relief' },
      { icon: 'award', title: 'Events' },
    ],
    coreValues: [
      { icon: 'badge', title: 'Professionalism' },
      { icon: 'shield', title: 'Integrity' },
      { icon: 'lightbulb', title: 'Innovation' },
      { icon: 'award', title: 'Excellence' },
      { icon: 'library', title: 'Continuous Learning' },
    ],
    approach: [
      { title: 'Listen first', text: 'We start with the people, the institution, and the result they need, then shape the work around that reality.' },
      { title: 'Build practical capacity', text: 'Training, consultancy, and support are designed so teams can apply what they learn in daily operations.' },
      { title: 'Protect quality', text: 'We work to clear standards, careful follow-through, and measurable improvement in care, learning, and leadership.' },
      { title: 'Stay with the work', text: 'Our role continues through implementation, review, and the next step, so progress holds after the first engagement.' },
    ],
  },

  photos: {
    study1: asset('photo-01.png'),
    study2: asset('photo-02.png'),
    study3: asset('photo-03.png'),
    study4: asset('photo-04.jpg'),
    aboutHero: asset('about-who-we-are.jpg'),
    aboutMission: asset('about-mission.svg'),
    aboutStory: asset('photo-01.png'),
    aboutTeam: asset('ChatGPT Image Aug 12, 2025, 02_21_07 PM (1).png'),
    presidentMessagePoster: `${asset('president-message-poster.jpg')}?v=founder-v5`,
  },
  presidentMessage: {
    title: 'Message from the President',
    video: '/videos/message-from-the-president.mp4?v=founder-v5',
  },
};

export const PROJECTS = [
  {
    slug: 'digital-transformation-publications',
    title: 'Digital Transformation & Publications',
    category: 'Alami Specialist Hospital | Professional Achievements',
    image: asset('photo-01.png'),
    pdf: '/projects/digital-transformation-publications.pdf',
    items: [
      'Developed the hospital website structure and content framework.',
      'Prepared two Annual Performance Report books.',
      'Developed the Hospital Services & Price Catalogue.',
      'Supported digital communication and online brand development.',
    ],
  },
  {
    slug: 'patient-experience-business-development',
    title: 'Patient Experience & Business Development',
    category: 'Alami Specialist Hospital | Professional Achievements',
    image: asset('photo-02.png'),
    pdf: '/projects/patient-experience-business-development.pdf',
    items: [
      'Developed patient follow-up and retention initiatives.',
      'Supported Call Centre and Customer Care improvement.',
      'Contributed to referral network development and patient engagement.',
      'Designed discount card and institutional partnership initiatives.',
    ],
  },
  {
    slug: 'performance-management-reporting',
    title: 'Performance Management & Reporting',
    category: 'Alami Specialist Hospital | Professional Achievements',
    image: asset('photo-03.png'),
    pdf: '/projects/performance-management-reporting.pdf',
    items: [
      'Developed daily and periodic hospital performance reporting formats.',
      'Prepared management reports and departmental performance summaries.',
      'Supported doctor KPI frameworks and performance monitoring.',
      'Contributed to patient registration, referral, and service utilization analysis.',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'mohamed-hussein-nor',
    full_name: 'Mr. Mohamed Hussein Nor',
    role: 'Founder & President, TUSMAAL Institute',
    title: 'Communications, Public Relations, Research & Institutional Development Professional',
    bio: 'Mr. Mohamed Hussein Nor is a multidisciplinary professional specializing in strategic leadership, communications, public relations, research, and institutional development. He serves as Head of Marketing & Public Relations at Alami Specialist Hospital and Founder & President of TUSMAAL Institute. With a background in Agriculture and postgraduate studies in One Health, he is passionate about strengthening institutions, empowering people, and advancing sustainable development in Somalia.',
    motto: 'Connecting Agriculture, Health, Research and Leadership for a Healthier Somalia.',
    photo: asset('mohamed-hussein-nor.jpg'),
  },
];

export const ABOUT_NAV = [
  { path: '/about#who-we-are', hash: 'who-we-are', shortLabel: 'Who We Are' },
  { path: '/about#vision', hash: 'vision', shortLabel: 'Vision' },
  { path: '/about#mission', hash: 'mission', shortLabel: 'Mission' },
  { path: '/about#core-values', hash: 'core-values', shortLabel: 'Core Values' },
  { path: '/about/leadership', shortLabel: 'Leadership & Team' },
  { path: '/about#approach', hash: 'approach', shortLabel: 'Our Approach' },
];
