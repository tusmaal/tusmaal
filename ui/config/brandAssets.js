export const CONTACT = {
  email: 'info@tusmaalinstitute.org',
  phone: '+252 61 7090076',
  phoneTel: 'tel:+252617090076',
};

const BASE = '/ResourcesPhotos';

const asset = name => `${BASE}/${encodeURIComponent(name)}`;

export const BRAND = {
  logo: asset('tusmaal.png'),
  logoOnDark: asset('tusmaal-ondark.png'),
  logoOnLight: asset('tusmaal.png'),
  logoIcon: asset('tusmaal.png'),
  favicon: asset('tusmaal.png'),

  /** Brand positioning — who we are in the market */
  positioning: "Somalia's Leading E-Learning Platform",

  /** Brand slogan — what people remember */
  slogan: 'Halka Aqoontu Xirfad Ku Noqoto',

  /** Brand promise — what learners receive */
  promise:
    'Empowering the next generation with practical digital skills, expert-led learning, and recognized certifications.',

  /** Homepage hero */
  heroHeading: 'Learn Future-Ready Digital Skills',
  heroHeadingAccent: 'Future-Ready Digital Skills',
  heroDesc:
    'Empowering the next generation with practical digital skills, expert-led learning, and recognized certifications.',
  footerDesc:
    'Empowering the next generation with practical digital skills, expert-led learning, and recognized certifications.',

  ctaTitle: 'Build Future-Ready Skills with Tusmaal',
  ctaDesc:
    "Join Somalia's leading e-learning platform and learn from expert instructors through flexible online courses. Earn recognized certificates and gain practical skills that prepare you for the digital economy.",

  about: {
    heroTitle: 'About TUSMAAL',
    intro:
      'TUSMAAL Institute waa madal xirfadeed oo isku xirta aqoonta, xirfadaha, cilmi-baarista, istaraatiijiyadda, tiknoolajiyadda iyo waxqabadka, si loo horumariyo shaqsiyaadka, xirfadlayaasha, ganacsiyada, hay\u2019adaha iyo bulshada.',
    vision:
      'In TUSMAAL noqoto hay\u2019ad hormuud u ah aqoonta, horumarinta awoodda, cilmi-baarista, horumarinta hay\u2019adaha iyo hal-abuurka Soomaaliya iyo gobolka.',
    mission:
      'Inaan bixino waxbarasho, tababarro, cilmi-baaris, la-talin, daabacaado, munaasabado iyo xalal wax-ku-ool ah oo kor u qaada aqoonta, xirfadda iyo waxqabadka.',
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
  },

  photos: {
    study1: asset('photo-01.png'),
    study2: asset('photo-02.png'),
    study3: asset('photo-03.png'),
    study4: asset('photo-04.jpg'),
    aboutHero: asset('photo-03.png'),
    aboutMission: asset('photo-02.png'),
    aboutStory: asset('photo-01.png'),
    aboutTeam: asset('ChatGPT Image Aug 12, 2025, 02_21_07 PM (1).png'),
  },
};
